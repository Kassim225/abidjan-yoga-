#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime, date
from typing import Dict, Any

class YogaStudioAPITester:
    def __init__(self, base_url: str):
        self.base_url = base_url.rstrip('/')
        self.tests_run = 0
        self.tests_passed = 0
        self.session = requests.Session()
        
    def log_test(self, name: str, success: bool, details: str = ""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED {details}")
        else:
            print(f"❌ {name} - FAILED {details}")
        return success
    
    def test_health_check(self) -> bool:
        """Test the health check endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/health", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Response: {data.get('status', 'unknown')}"
            return self.log_test("Health Check", success, details)
        except Exception as e:
            return self.log_test("Health Check", False, f"Error: {str(e)}")
    
    def test_studio_info(self) -> bool:
        """Test studio info endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/studio-info", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Studio: {data.get('name', 'unknown')}"
            return self.log_test("Studio Info", success, details)
        except Exception as e:
            return self.log_test("Studio Info", False, f"Error: {str(e)}")
    
    def test_courses_list(self) -> bool:
        """Test courses listing endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/courses", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Courses found: {len(data)}"
            return self.log_test("Courses List", success, details)
        except Exception as e:
            return self.log_test("Courses List", False, f"Error: {str(e)}")
    
    def test_retreats_list(self) -> bool:
        """Test retreats listing endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/retreats", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Retreats found: {len(data)}"
            return self.log_test("Retreats List", success, details)
        except Exception as e:
            return self.log_test("Retreats List", False, f"Error: {str(e)}")
    
    def test_testimonials_list(self) -> bool:
        """Test testimonials listing endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/testimonials", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Testimonials found: {len(data)}"
            return self.log_test("Testimonials List", success, details)
        except Exception as e:
            return self.log_test("Testimonials List", False, f"Error: {str(e)}")
    
    def test_blog_posts_list(self) -> bool:
        """Test blog posts listing endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/blog", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Blog posts found: {len(data)}"
            return self.log_test("Blog Posts List", success, details)
        except Exception as e:
            return self.log_test("Blog Posts List", False, f"Error: {str(e)}")
    
    def test_contact_form(self) -> bool:
        """Test contact form submission"""
        try:
            contact_data = {
                "name": "Test User",
                "email": "test@example.com",
                "phone": "+225 07 47 523 228",
                "subject": "Test Message",
                "message": "This is a test message from the API tester."
            }
            
            response = self.session.post(
                f"{self.base_url}/api/contact", 
                json=contact_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Response: {data.get('status', 'unknown')}"
            return self.log_test("Contact Form", success, details)
        except Exception as e:
            return self.log_test("Contact Form", False, f"Error: {str(e)}")
    
    def test_user_creation(self) -> str:
        """Test user creation and return user ID"""
        try:
            user_data = {
                "name": "Test User",
                "email": f"test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
                "phone": "+225 07 47 523 228"
            }
            
            response = self.session.post(
                f"{self.base_url}/api/users",
                json=user_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            user_id = None
            if success:
                data = response.json()
                user_id = data.get('id')
                details += f", User ID: {user_id}"
            
            self.log_test("User Creation", success, details)
            return user_id if success else None
        except Exception as e:
            self.log_test("User Creation", False, f"Error: {str(e)}")
            return None
    
    def test_course_creation(self) -> str:
        """Test course creation and return course ID"""
        try:
            course_data = {
                "name": "Test Yoga Course",
                "description": "A test yoga course for API testing",
                "instructor": "Test Instructor",
                "course_type": "hatha",
                "level": "beginner",
                "duration_minutes": 60,
                "price": 15000.0,
                "max_participants": 10,
                "schedule": [
                    {"day": "monday", "time": "09:00", "duration": 60}
                ]
            }
            
            response = self.session.post(
                f"{self.base_url}/api/courses",
                json=course_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            course_id = None
            if success:
                data = response.json()
                course_id = data.get('id')
                details += f", Course ID: {course_id}"
            
            self.log_test("Course Creation", success, details)
            return course_id if success else None
        except Exception as e:
            self.log_test("Course Creation", False, f"Error: {str(e)}")
            return None
    
    def test_booking_creation(self, user_id: str, course_id: str) -> bool:
        """Test booking creation"""
        if not user_id or not course_id:
            return self.log_test("Booking Creation", False, "Missing user_id or course_id")
        
        try:
            booking_data = {
                "user_id": user_id,
                "course_id": course_id,
                "booking_date": "2025-02-01",
                "booking_time": "09:00",
                "notes": "Test booking"
            }
            
            response = self.session.post(
                f"{self.base_url}/api/bookings",
                json=booking_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Booking ID: {data.get('id')}"
            
            return self.log_test("Booking Creation", success, details)
        except Exception as e:
            return self.log_test("Booking Creation", False, f"Error: {str(e)}")
    
    def run_all_tests(self):
        """Run all API tests"""
        print("🧪 Starting Abidjan Yoga Studio API Tests")
        print("=" * 50)
        
        # Basic endpoint tests
        self.test_health_check()
        self.test_studio_info()
        self.test_courses_list()
        self.test_retreats_list()
        self.test_testimonials_list()
        self.test_blog_posts_list()
        self.test_contact_form()
        
        # CRUD operation tests
        user_id = self.test_user_creation()
        course_id = self.test_course_creation()
        
        if user_id and course_id:
            self.test_booking_creation(user_id, course_id)
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed! Backend API is working correctly.")
            return 0
        else:
            print(f"⚠️  {self.tests_run - self.tests_passed} tests failed. Please check the backend.")
            return 1

def main():
    # Get the backend URL from environment
    backend_url = "https://ede3ef5a-014f-438f-be28-31cfa03c4f03.preview.emergentagent.com"
    
    print(f"🔗 Testing backend at: {backend_url}")
    
    tester = YogaStudioAPITester(backend_url)
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())