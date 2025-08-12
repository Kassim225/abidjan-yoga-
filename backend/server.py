from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime, date
import os
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
import uuid
from enum import Enum

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="Abidjan Yoga Studio API",
    description="API for managing yoga studio operations including courses, bookings, and user management",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database connection
MONGO_URL = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGO_URL)
database = client.yoga_studio

# Collections
users_collection = database.users
courses_collection = database.courses
bookings_collection = database.bookings
retreats_collection = database.retreats
blog_posts_collection = database.blog_posts
testimonials_collection = database.testimonials

# Enums
class CourseLevel(str, Enum):
    BEGINNER = "beginner"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"
    ALL_LEVELS = "all_levels"

class CourseType(str, Enum):
    HATHA = "hatha"
    VINYASA = "vinyasa"
    MEDITATION = "meditation"
    PRENATAL = "prenatal"
    RESTORATIVE = "restorative"
    POWER = "power"

class BookingStatus(str, Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"

# Pydantic Models
class User(BaseModel):
    id: str = None
    name: str
    email: EmailStr
    phone: Optional[str] = None
    created_at: datetime = None
    is_active: bool = True

class Course(BaseModel):
    id: str = None
    name: str
    description: str
    instructor: str
    course_type: CourseType
    level: CourseLevel
    duration_minutes: int
    price: float
    max_participants: int
    schedule: List[dict]  # [{day: "monday", time: "09:00", duration: 60}]
    image_url: Optional[str] = None
    is_active: bool = True
    created_at: datetime = None

class Booking(BaseModel):
    id: str = None
    user_id: str
    course_id: str
    booking_date: date
    booking_time: str
    status: BookingStatus = BookingStatus.PENDING
    notes: Optional[str] = None
    created_at: datetime = None

class Retreat(BaseModel):
    id: str = None
    title: str
    description: str
    instructor: str
    start_date: date
    end_date: date
    location: str
    price: float
    max_participants: int
    includes: List[str]
    image_url: Optional[str] = None
    is_active: bool = True
    created_at: datetime = None

class BlogPost(BaseModel):
    id: str = None
    title: str
    content: str
    author: str
    excerpt: Optional[str] = None
    image_url: Optional[str] = None
    tags: List[str] = []
    published: bool = False
    created_at: datetime = None
    updated_at: datetime = None

class Testimonial(BaseModel):
    id: str = None
    name: str
    content: str
    rating: int  # 1-5
    course_type: Optional[str] = None
    image_url: Optional[str] = None
    is_featured: bool = False
    created_at: datetime = None

class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str

# Helper functions
def generate_id():
    return str(uuid.uuid4())

async def get_database():
    return database

# Health check endpoint
@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# User endpoints
@app.post("/api/users", response_model=User)
async def create_user(user: User):
    """Create a new user"""
    user.id = generate_id()
    user.created_at = datetime.utcnow()
    
    # Check if user already exists
    existing_user = await users_collection.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="User with this email already exists")
    
    user_dict = user.dict()
    await users_collection.insert_one(user_dict)
    return user

@app.get("/api/users/{user_id}", response_model=User)
async def get_user(user_id: str):
    """Get user by ID"""
    user = await users_collection.find_one({"id": user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return User(**user)

@app.get("/api/users", response_model=List[User])
async def list_users(skip: int = 0, limit: int = 50):
    """List all users with pagination"""
    users = await users_collection.find().skip(skip).limit(limit).to_list(length=limit)
    return [User(**user) for user in users]

# Course endpoints
@app.post("/api/courses", response_model=Course)
async def create_course(course: Course):
    """Create a new course"""
    course.id = generate_id()
    course.created_at = datetime.utcnow()
    
    course_dict = course.dict()
    await courses_collection.insert_one(course_dict)
    return course

@app.get("/api/courses", response_model=List[Course])
async def list_courses(
    skip: int = 0, 
    limit: int = 20,
    course_type: Optional[CourseType] = None,
    level: Optional[CourseLevel] = None,
    active_only: bool = True
):
    """List courses with optional filtering"""
    filters = {}
    if course_type:
        filters["course_type"] = course_type
    if level:
        filters["level"] = level
    if active_only:
        filters["is_active"] = True
    
    courses = await courses_collection.find(filters).skip(skip).limit(limit).to_list(length=limit)
    return [Course(**course) for course in courses]

@app.get("/api/courses/{course_id}", response_model=Course)
async def get_course(course_id: str):
    """Get course by ID"""
    course = await courses_collection.find_one({"id": course_id})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return Course(**course)

@app.put("/api/courses/{course_id}", response_model=Course)
async def update_course(course_id: str, course_update: Course):
    """Update a course"""
    existing_course = await courses_collection.find_one({"id": course_id})
    if not existing_course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    course_update.id = course_id
    course_dict = course_update.dict()
    await courses_collection.replace_one({"id": course_id}, course_dict)
    return course_update

# Booking endpoints
@app.post("/api/bookings", response_model=Booking)
async def create_booking(booking: Booking):
    """Create a new booking"""
    booking.id = generate_id()
    booking.created_at = datetime.utcnow()
    
    # Check if user exists
    user = await users_collection.find_one({"id": booking.user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Check if course exists
    course = await courses_collection.find_one({"id": booking.course_id})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Check for existing booking on the same date and time
    existing_booking = await bookings_collection.find_one({
        "user_id": booking.user_id,
        "booking_date": booking.booking_date,
        "booking_time": booking.booking_time,
        "status": {"$ne": BookingStatus.CANCELLED}
    })
    if existing_booking:
        raise HTTPException(status_code=400, detail="You already have a booking at this time")
    
    booking_dict = booking.dict()
    await bookings_collection.insert_one(booking_dict)
    return booking

@app.get("/api/bookings", response_model=List[Booking])
async def list_bookings(
    skip: int = 0, 
    limit: int = 50,
    user_id: Optional[str] = None,
    status: Optional[BookingStatus] = None
):
    """List bookings with optional filtering"""
    filters = {}
    if user_id:
        filters["user_id"] = user_id
    if status:
        filters["status"] = status
    
    bookings = await bookings_collection.find(filters).skip(skip).limit(limit).to_list(length=limit)
    return [Booking(**booking) for booking in bookings]

@app.get("/api/bookings/{booking_id}", response_model=Booking)
async def get_booking(booking_id: str):
    """Get booking by ID"""
    booking = await bookings_collection.find_one({"id": booking_id})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return Booking(**booking)

@app.put("/api/bookings/{booking_id}/status", response_model=Booking)
async def update_booking_status(booking_id: str, status: BookingStatus):
    """Update booking status"""
    booking = await bookings_collection.find_one({"id": booking_id})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    await bookings_collection.update_one(
        {"id": booking_id},
        {"$set": {"status": status}}
    )
    
    updated_booking = await bookings_collection.find_one({"id": booking_id})
    return Booking(**updated_booking)

# Retreat endpoints
@app.post("/api/retreats", response_model=Retreat)
async def create_retreat(retreat: Retreat):
    """Create a new retreat"""
    retreat.id = generate_id()
    retreat.created_at = datetime.utcnow()
    
    retreat_dict = retreat.dict()
    await retreats_collection.insert_one(retreat_dict)
    return retreat

@app.get("/api/retreats", response_model=List[Retreat])
async def list_retreats(
    skip: int = 0, 
    limit: int = 20,
    active_only: bool = True,
    upcoming_only: bool = False
):
    """List retreats with optional filtering"""
    filters = {}
    if active_only:
        filters["is_active"] = True
    if upcoming_only:
        filters["start_date"] = {"$gte": date.today()}
    
    retreats = await retreats_collection.find(filters).skip(skip).limit(limit).to_list(length=limit)
    return [Retreat(**retreat) for retreat in retreats]

@app.get("/api/retreats/{retreat_id}", response_model=Retreat)
async def get_retreat(retreat_id: str):
    """Get retreat by ID"""
    retreat = await retreats_collection.find_one({"id": retreat_id})
    if not retreat:
        raise HTTPException(status_code=404, detail="Retreat not found")
    return Retreat(**retreat)

# Blog endpoints
@app.post("/api/blog", response_model=BlogPost)
async def create_blog_post(post: BlogPost):
    """Create a new blog post"""
    post.id = generate_id()
    post.created_at = datetime.utcnow()
    post.updated_at = datetime.utcnow()
    
    post_dict = post.dict()
    await blog_posts_collection.insert_one(post_dict)
    return post

@app.get("/api/blog", response_model=List[BlogPost])
async def list_blog_posts(
    skip: int = 0, 
    limit: int = 10,
    published_only: bool = True
):
    """List blog posts"""
    filters = {}
    if published_only:
        filters["published"] = True
    
    posts = await blog_posts_collection.find(filters).sort("created_at", -1).skip(skip).limit(limit).to_list(length=limit)
    return [BlogPost(**post) for post in posts]

@app.get("/api/blog/{post_id}", response_model=BlogPost)
async def get_blog_post(post_id: str):
    """Get blog post by ID"""
    post = await blog_posts_collection.find_one({"id": post_id})
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return BlogPost(**post)

# Testimonial endpoints
@app.post("/api/testimonials", response_model=Testimonial)
async def create_testimonial(testimonial: Testimonial):
    """Create a new testimonial"""
    testimonial.id = generate_id()
    testimonial.created_at = datetime.utcnow()
    
    testimonial_dict = testimonial.dict()
    await testimonials_collection.insert_one(testimonial_dict)
    return testimonial

@app.get("/api/testimonials", response_model=List[Testimonial])
async def list_testimonials(
    skip: int = 0, 
    limit: int = 20,
    featured_only: bool = False
):
    """List testimonials"""
    filters = {}
    if featured_only:
        filters["is_featured"] = True
    
    testimonials = await testimonials_collection.find(filters).skip(skip).limit(limit).to_list(length=limit)
    return [Testimonial(**testimonial) for testimonial in testimonials]

# Contact endpoint
@app.post("/api/contact")
async def send_contact_message(message: ContactMessage):
    """Handle contact form submission"""
    # In a real application, you would send an email or store in database
    # For now, we'll just return a success response
    return {
        "status": "success",
        "message": "Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais."
    }

# Studio info endpoint
@app.get("/api/studio-info")
async def get_studio_info():
    """Get general studio information"""
    return {
        "name": "Abidjan Yoga Studio",
        "tagline": "Paix • Équilibre • Harmonie",
        "description": "Découvrez la paix intérieure et l'équilibre à travers nos cours de yoga authentiques au cœur d'Abidjan.",
        "address": "Cocody, Abidjan, Côte d'Ivoire",
        "phone": "+225 XX XX XX XX",
        "email": "info@abidjan-yoga.ci",
        "hours": {
            "monday": "06:00-21:00",
            "tuesday": "06:00-21:00",
            "wednesday": "06:00-21:00",
            "thursday": "06:00-21:00",
            "friday": "06:00-21:00",
            "saturday": "06:00-21:00",
            "sunday": "08:00-18:00"
        },
        "social_media": {
            "facebook": "",
            "instagram": "",
            "youtube": ""
        }
    }

# Initialize sample data
@app.on_event("startup")
async def startup_event():
    """Initialize sample data on startup"""
    
    # Check if courses already exist
    existing_courses = await courses_collection.count_documents({})
    if existing_courses == 0:
        # Sample courses
        sample_courses = [
            {
                "id": generate_id(),
                "name": "Hatha Yoga - Débutant",
                "description": "Parfait pour débuter, ce yoga doux vous aide à découvrir les postures de base",
                "instructor": "Marie Kouassi",
                "course_type": "hatha",
                "level": "beginner",
                "duration_minutes": 60,
                "price": 15000,
                "max_participants": 15,
                "schedule": [
                    {"day": "monday", "time": "09:00", "duration": 60},
                    {"day": "wednesday", "time": "18:00", "duration": 60},
                    {"day": "friday", "time": "09:00", "duration": 60}
                ],
                "image_url": "https://images.unsplash.com/photo-1635101003219-3c1d41f12f3f",
                "is_active": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": generate_id(),
                "name": "Vinyasa Flow - Intermédiaire",
                "description": "Un enchaînement fluide de postures synchronisées avec la respiration",
                "instructor": "Koffi Asante",
                "course_type": "vinyasa",
                "level": "intermediate",
                "duration_minutes": 75,
                "price": 18000,
                "max_participants": 12,
                "schedule": [
                    {"day": "tuesday", "time": "07:00", "duration": 75},
                    {"day": "thursday", "time": "19:00", "duration": 75},
                    {"day": "saturday", "time": "10:00", "duration": 75}
                ],
                "image_url": "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
                "is_active": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": generate_id(),
                "name": "Méditation & Pleine Conscience",
                "description": "Développez votre paix intérieure et votre pleine conscience",
                "instructor": "Fatou Sanogo",
                "course_type": "meditation",
                "level": "all_levels",
                "duration_minutes": 45,
                "price": 12000,
                "max_participants": 20,
                "schedule": [
                    {"day": "monday", "time": "07:30", "duration": 45},
                    {"day": "wednesday", "time": "12:00", "duration": 45},
                    {"day": "friday", "time": "20:00", "duration": 45},
                    {"day": "sunday", "time": "09:00", "duration": 45}
                ],
                "image_url": "https://images.unsplash.com/reserve/YEc7WB6ASDydBTw6GDlF_antalya-beach-lulu.jpg",
                "is_active": True,
                "created_at": datetime.utcnow()
            }
        ]
        
        await courses_collection.insert_many(sample_courses)
        print("Sample courses inserted successfully")
    
    # Check if testimonials already exist
    existing_testimonials = await testimonials_collection.count_documents({})
    if existing_testimonials == 0:
        # Sample testimonials
        sample_testimonials = [
            {
                "id": generate_id(),
                "name": "Marie K.",
                "content": "Ce studio a transformé ma vie. L'atmosphère bienveillante et les cours de qualité m'ont aidée à retrouver confiance en moi.",
                "rating": 5,
                "course_type": "hatha",
                "is_featured": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": generate_id(),
                "name": "Kofi A.",
                "content": "Excellent accueil et professeurs très compétents. Je recommande vivement pour tous ceux qui cherchent à débuter le yoga.",
                "rating": 5,
                "course_type": "vinyasa",
                "is_featured": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": generate_id(),
                "name": "Fatou S.",
                "content": "Les retraites organisées par le studio sont magiques. Une vraie reconnexion avec soi-même dans un cadre exceptionnel.",
                "rating": 5,
                "course_type": "meditation",
                "is_featured": True,
                "created_at": datetime.utcnow()
            }
        ]
        
        await testimonials_collection.insert_many(sample_testimonials)
        print("Sample testimonials inserted successfully")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)