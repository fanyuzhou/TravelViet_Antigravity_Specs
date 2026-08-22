# TravelViet — User Flows and Acceptance Criteria

## Flow 1: Search flight
1. User enters departure.
2. User enters destination.
3. User selects trip type.
4. User selects departure date.
5. User selects return date when round trip.
6. User clicks Tìm Kiếm.
7. App navigates to Flights.
8. Search criteria appear in the search summary.
9. Results are filtered accordingly.

Acceptance:
- Invalid date combinations are rejected.
- Return date cannot be earlier than departure date.
- Search works on desktop and mobile.

## Flow 2: Filter flight
1. Open Flights.
2. Change price sort.
3. Select trip type.
4. Select direct/multi-city.
5. Select airlines.
6. Select departure time.
7. Select cabin.
8. Results update.

Acceptance:
- Multiple filters combine correctly.
- Clear filters resets all filters.
- Empty results state is displayed.

## Flow 3: Book flight
1. User clicks a flight.
2. Detail page opens.
3. User selects Economy or Business.
4. User clicks Chọn chuyến bay.
5. Flight fare is added to cart.
6. Cart badge updates.
7. User can continue browsing or open cart.

## Flow 4: Book tour
1. User opens Tours.
2. User filters/sorts tours.
3. User clicks a tour.
4. Detail page opens.
5. User reviews itinerary.
6. User clicks Chọn tour.
7. Tour is added to cart.

## Flow 5: Checkout
1. User opens Cart.
2. User reviews selected items.
3. User removes unwanted items if necessary.
4. User enters customer information.
5. User clicks Đăng ký.
6. Client validation runs.
7. Booking is created.
8. Unique booking code is generated.
9. Success screen appears.
10. Optional mailto confirmation action appears.

Acceptance:
- Cannot submit empty cart.
- Cannot submit invalid email.
- Cannot submit without required name/email.
- Total equals sum of selected items.

## Flow 6: Admin login
1. Login with admin demo account.
2. Redirect to Dashboard.
3. Sidebar appears.
4. KPI cards render.
5. Charts render.
6. Country table renders.

## Flow 7: Admin tour CRUD
1. Admin opens Tours.
2. Sees 20 tours/page.
3. Searches.
4. Creates tour.
5. Edits tour.
6. Deletes tour.
7. Pagination works.

## Flow 8: Admin flight CRUD
Same pattern as tours.

## Flow 9: Unauthorized access
- Logged-out visitor attempting admin page is redirected to Login.
- Logged-in normal user attempting admin page is redirected to Home or an Unauthorized page.

## Quality acceptance
No broken links.
No uncaught JavaScript errors in normal flows.
No placeholder `#` links for functional navigation.
All requested pages exist.
