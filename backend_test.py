import requests
import sys
import json
from datetime import datetime

class SchoolWebsiteAPITester:
    def __init__(self, base_url="https://mandir-personalized.preview.emergentagent.com"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.admin_email = "admin@srtvidyamandir.com"
        self.admin_password = "Admin@SRT2025"

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        if headers:
            test_headers.update(headers)
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    if isinstance(response_data, dict) and len(response_data) <= 5:
                        print(f"   Response: {response_data}")
                    elif isinstance(response_data, list) and len(response_data) <= 3:
                        print(f"   Response: {len(response_data)} items")
                except:
                    pass
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Response text: {response.text[:200]}")

            return success, response.json() if response.content else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_admin_login(self):
        """Test admin login and get token"""
        print("\n🔐 Testing Admin Authentication...")
        success, response = self.run_test(
            "Admin Login",
            "POST",
            "auth/login",
            200,
            data={"email": self.admin_email, "password": self.admin_password}
        )
        if success and 'token' in response:
            self.token = response['token']
            print(f"   Token obtained: {self.token[:20]}...")
            return True
        return False

    def test_auth_me(self):
        """Test getting current user info"""
        success, response = self.run_test(
            "Get Current User",
            "GET",
            "auth/me",
            200
        )
        return success and response.get('role') == 'admin'

    def test_logout(self):
        """Test logout"""
        success, _ = self.run_test(
            "Admin Logout",
            "POST",
            "auth/logout",
            200
        )
        return success

    def test_stats_endpoint(self):
        """Test public stats endpoint"""
        success, response = self.run_test(
            "Get Stats (Public)",
            "GET",
            "stats",
            200
        )
        if success:
            required_fields = ['total_students', 'total_staff', 'result_percentage']
            for field in required_fields:
                if field not in response:
                    print(f"   ⚠️  Missing field: {field}")
                    return False
        return success

    def test_announcements_crud(self):
        """Test announcements CRUD operations with search"""
        print("\n📢 Testing Announcements CRUD...")
        
        # Get announcements (public)
        success, announcements = self.run_test(
            "Get Announcements",
            "GET",
            "announcements",
            200
        )
        if not success:
            return False

        # Test announcements with search
        success2, searched = self.run_test(
            "Get Announcements with Search",
            "GET",
            "announcements?search=test",
            200
        )
        if not success2:
            return False

        # Create announcement (admin only)
        test_announcement = {
            "title": "Test Announcement",
            "content": "This is a test announcement for API testing",
            "priority": "normal"
        }
        success3, created = self.run_test(
            "Create Announcement",
            "POST",
            "announcements",
            200,
            data=test_announcement
        )
        if not success3:
            return False

        announcement_id = created.get('id')
        if not announcement_id:
            print("   ❌ No ID returned from create")
            return False

        # Delete announcement
        success4, _ = self.run_test(
            "Delete Announcement",
            "DELETE",
            f"announcements/{announcement_id}",
            200
        )
        return success4

    def test_events_crud(self):
        """Test events CRUD operations with search and filters"""
        print("\n📅 Testing Events CRUD...")
        
        # Get events (public)
        success, events = self.run_test(
            "Get Events",
            "GET",
            "events",
            200
        )
        if not success:
            return False

        # Test events with search
        success2, searched = self.run_test(
            "Get Events with Search",
            "GET",
            "events?search=test",
            200
        )
        if not success2:
            return False

        # Test events with category filter
        success3, filtered = self.run_test(
            "Get Events with Category Filter",
            "GET",
            "events?category=general",
            200
        )
        if not success3:
            return False

        # Create event (admin only)
        test_event = {
            "title": "Test Event",
            "description": "This is a test event for API testing",
            "date": "2025-02-15",
            "category": "general"
        }
        success4, created = self.run_test(
            "Create Event",
            "POST",
            "events",
            200,
            data=test_event
        )
        if not success4:
            return False

        event_id = created.get('id')
        if not event_id:
            print("   ❌ No ID returned from create")
            return False

        # Delete event
        success5, _ = self.run_test(
            "Delete Event",
            "DELETE",
            f"events/{event_id}",
            200
        )
        return success5

    def test_admissions_flow(self):
        """Test admissions submission, status updates, and export"""
        print("\n🎓 Testing Admissions Flow...")
        
        # Submit admission (public)
        test_admission = {
            "student_name": "Test Student",
            "parent_name": "Test Parent",
            "email": "test@example.com",
            "phone": "+91 9876543210",
            "date_of_birth": "2010-05-15",
            "gender": "male",
            "address": "Test Address, Test City",
            "class_applying": "10th Standard",
            "additional_info": "Test submission for API testing"
        }
        success, created = self.run_test(
            "Submit Admission",
            "POST",
            "admissions",
            200,
            data=test_admission
        )
        if not success:
            return False

        admission_id = created.get('id')
        if not admission_id:
            print("   ❌ No admission ID returned")
            return False

        # Get admissions (admin only)
        success2, admissions = self.run_test(
            "Get Admissions (Admin)",
            "GET",
            "admissions",
            200
        )
        if not success2:
            return False

        # Test admissions with search filter
        success3, filtered_admissions = self.run_test(
            "Get Admissions with Search",
            "GET",
            "admissions?search=Test Student",
            200
        )
        if not success3:
            return False

        # Test admissions with status filter
        success4, status_filtered = self.run_test(
            "Get Admissions with Status Filter",
            "GET",
            "admissions?status=pending",
            200
        )
        if not success4:
            return False

        # Test admission status update - approve
        success5, _ = self.run_test(
            "Update Admission Status to Approved",
            "PUT",
            f"admissions/{admission_id}/status",
            200,
            data={"status": "approved"}
        )
        if not success5:
            return False

        # Test admission status update - reject
        success6, _ = self.run_test(
            "Update Admission Status to Rejected",
            "PUT",
            f"admissions/{admission_id}/status",
            200,
            data={"status": "rejected"}
        )
        if not success6:
            return False

        # Test admission status update - waitlist
        success7, _ = self.run_test(
            "Update Admission Status to Waitlisted",
            "PUT",
            f"admissions/{admission_id}/status",
            200,
            data={"status": "waitlisted"}
        )
        if not success7:
            return False

        return True

    def test_admissions_export(self):
        """Test admissions CSV export"""
        print("\n📊 Testing Admissions Export...")
        
        # Test CSV export endpoint
        url = f"{self.base_url}/api/admissions/export"
        headers = {}
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        
        self.tests_run += 1
        print(f"\n🔍 Testing Admissions CSV Export...")
        print(f"   URL: {url}")
        
        try:
            response = requests.get(url, headers=headers)
            success = response.status_code == 200
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                # Check if response is CSV
                content_type = response.headers.get('content-type', '')
                if 'text/csv' in content_type:
                    print("   ✅ CSV content type confirmed")
                else:
                    print(f"   ⚠️  Unexpected content type: {content_type}")
            else:
                print(f"❌ Failed - Expected 200, got {response.status_code}")
            return success
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False

    def test_contact_flow(self):
        """Test contact form submission, viewing, and export"""
        print("\n📧 Testing Contact Flow...")
        
        # Submit contact (public)
        test_contact = {
            "name": "Test User",
            "email": "testuser@example.com",
            "phone": "+91 9876543210",
            "subject": "Test Inquiry",
            "message": "This is a test message for API testing"
        }
        success, created = self.run_test(
            "Submit Contact",
            "POST",
            "contact",
            200,
            data=test_contact
        )
        if not success:
            return False

        # Get contacts (admin only)
        success2, contacts = self.run_test(
            "Get Contacts (Admin)",
            "GET",
            "contact",
            200
        )
        if not success2:
            return False

        # Test contacts with search filter
        success3, filtered_contacts = self.run_test(
            "Get Contacts with Search",
            "GET",
            "contact?search=Test User",
            200
        )
        return success3

    def test_contact_export(self):
        """Test contact messages CSV export"""
        print("\n📊 Testing Contact Export...")
        
        # Test CSV export endpoint
        url = f"{self.base_url}/api/contact/export"
        headers = {}
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        
        self.tests_run += 1
        print(f"\n🔍 Testing Contact CSV Export...")
        print(f"   URL: {url}")
        
        try:
            response = requests.get(url, headers=headers)
            success = response.status_code == 200
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                # Check if response is CSV
                content_type = response.headers.get('content-type', '')
                if 'text/csv' in content_type:
                    print("   ✅ CSV content type confirmed")
                else:
                    print(f"   ⚠️  Unexpected content type: {content_type}")
            else:
                print(f"❌ Failed - Expected 200, got {response.status_code}")
            return success
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False

    def test_gallery_endpoints(self):
        """Test gallery endpoints including new upload functionality"""
        print("\n🖼️ Testing Gallery...")
        
        # Get gallery (public)
        success, gallery = self.run_test(
            "Get Gallery",
            "GET",
            "gallery",
            200
        )
        if not success:
            return False

        # Test gallery with category filter
        success2, filtered_gallery = self.run_test(
            "Get Gallery with Category Filter",
            "GET",
            "gallery?category=general",
            200
        )
        if not success2:
            return False

        return True

    def test_gallery_upload_flow(self):
        """Test gallery upload, retrieve, and delete flow"""
        print("\n📤 Testing Gallery Upload Flow...")
        
        # Create a simple test image (1x1 pixel PNG)
        import base64
        # Minimal PNG data for testing
        png_data = base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChAI9jU77yQAAAABJRU5ErkJggg==')
        
        # Test gallery upload (admin only)
        url = f"{self.base_url}/api/gallery/upload?title=Test Image&category=general&description=Test upload"
        headers = {}
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        
        files = {'file': ('test.png', png_data, 'image/png')}
        
        self.tests_run += 1
        print(f"\n🔍 Testing Gallery Upload...")
        print(f"   URL: {url}")
        
        try:
            response = requests.post(url, files=files, headers=headers)
            success = response.status_code == 200
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                upload_result = response.json()
                gallery_id = upload_result.get('id')
                
                if gallery_id:
                    # Test image retrieval (binary response, not JSON)
                    url_img = f"{self.base_url}/api/gallery/image/{gallery_id}"
                    headers_img = {}
                    if self.token:
                        headers_img['Authorization'] = f'Bearer {self.token}'
                    
                    self.tests_run += 1
                    print(f"\n🔍 Testing Get Gallery Image...")
                    print(f"   URL: {url_img}")
                    
                    try:
                        response_img = requests.get(url_img, headers=headers_img)
                        success2 = response_img.status_code == 200
                        if success2:
                            self.tests_passed += 1
                            print(f"✅ Passed - Status: {response_img.status_code}")
                            print(f"   Content-Type: {response_img.headers.get('content-type', 'unknown')}")
                        else:
                            print(f"❌ Failed - Expected 200, got {response_img.status_code}")
                    except Exception as e:
                        print(f"❌ Failed - Error: {str(e)}")
                        success2 = False
                    
                    # Test gallery delete (soft delete)
                    success3, _ = self.run_test(
                        "Delete Gallery Item",
                        "DELETE",
                        f"gallery/{gallery_id}",
                        200
                    )
                    
                    return success and success2 and success3
                else:
                    print("   ❌ No gallery ID returned from upload")
                    return False
            else:
                print(f"❌ Failed - Expected 200, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Response text: {response.text[:200]}")
                return False
                
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False

    def test_unauthorized_access(self):
        """Test unauthorized access to admin endpoints"""
        print("\n🔒 Testing Unauthorized Access...")
        
        # Temporarily remove token
        original_token = self.token
        self.token = None
        
        # Try to create announcement without auth
        success, _ = self.run_test(
            "Create Announcement (No Auth)",
            "POST",
            "announcements",
            401,
            data={"title": "Test", "content": "Test", "priority": "normal"}
        )
        
        # Try to get admissions without auth
        success2, _ = self.run_test(
            "Get Admissions (No Auth)",
            "GET",
            "admissions",
            401
        )
        
        # Restore token
        self.token = original_token
        
        return success and success2

    def test_email_logs(self):
        """Test email logs endpoint"""
        print("\n📧 Testing Email Logs...")
        
        # Get email logs (admin only)
        success, logs = self.run_test(
            "Get Email Logs",
            "GET",
            "email-logs",
            200
        )
        if success:
            print(f"   📧 Found {len(logs) if isinstance(logs, list) else 0} email logs")
        return success

def main():
    print("🏫 Starting S.R.T. Vidyamandir API Testing...")
    print("=" * 60)
    
    tester = SchoolWebsiteAPITester()
    
    # Test sequence
    test_results = []
    
    # 1. Test public endpoints first
    test_results.append(("Stats Endpoint", tester.test_stats_endpoint()))
    test_results.append(("Gallery Endpoint", tester.test_gallery_endpoints()))
    
    # 2. Test authentication
    if not tester.test_admin_login():
        print("\n❌ Admin login failed - stopping tests")
        return 1
    
    test_results.append(("Admin Login", True))
    test_results.append(("Auth Me", tester.test_auth_me()))
    
    # 3. Test CRUD operations with new features
    test_results.append(("Announcements CRUD", tester.test_announcements_crud()))
    test_results.append(("Events CRUD", tester.test_events_crud()))
    
    # 4. Test form submissions and new features
    test_results.append(("Admissions Flow", tester.test_admissions_flow()))
    test_results.append(("Admissions Export", tester.test_admissions_export()))
    test_results.append(("Contact Flow", tester.test_contact_flow()))
    test_results.append(("Contact Export", tester.test_contact_export()))
    
    # 5. Test gallery features
    test_results.append(("Gallery Upload Flow", tester.test_gallery_upload_flow()))
    
    # 6. Test email logs
    test_results.append(("Email Logs", tester.test_email_logs()))
    
    # 7. Test security
    test_results.append(("Unauthorized Access", tester.test_unauthorized_access()))
    
    # 8. Test logout
    test_results.append(("Admin Logout", tester.test_logout()))
    
    # Print summary
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    
    passed_tests = sum(1 for _, result in test_results if result)
    total_tests = len(test_results)
    
    for test_name, result in test_results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status} {test_name}")
    
    print(f"\n📈 Overall: {passed_tests}/{total_tests} tests passed")
    print(f"📈 API Calls: {tester.tests_passed}/{tester.tests_run} successful")
    
    success_rate = (passed_tests / total_tests) * 100
    print(f"📈 Success Rate: {success_rate:.1f}%")
    
    if success_rate >= 80:
        print("\n🎉 Backend API testing completed successfully!")
        return 0
    else:
        print("\n⚠️  Backend has significant issues that need attention")
        return 1

if __name__ == "__main__":
    sys.exit(main())