# CoffeeSpot Mobile

**React Native exam project**

**APK:** [Download / install the Android APK](https://expo.dev/accounts/gnikolov7/projects/CoffeeSpotMobile/builds/66d0ae80-35f4-4cb3-9fe9-a9da75cefeb5)

Repository: https://github.com/gnikolov7/CoffeeSpot-Mobile

CoffeeSpot Mobile is a React Native application for discovering and sharing restaurants, cafés, bakeries and bars. Users can register, log in, browse places, open place details, create their own places, edit or delete their own content, upload a place photo, and write reviews with a rating.

## Tech stack

- React Native with Expo
- TypeScript
- React Navigation
- Supabase Auth
- Supabase PostgreSQL database
- Supabase Storage
- AsyncStorage for persisted authentication
- Expo Image Picker
- React Native Community Slider
- React Native Picker

## Install and run

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

4. Start the project:

```bash
npx expo start
```

The application can be opened with Expo Go during development.

---

# Functional Guide

## 1. Project Overview

**Application Name:** CoffeeSpot Mobile

**Application Category / Topic:** Food & Places / Community Discovery

**Main Purpose:**  
CoffeeSpot Mobile helps users discover places such as restaurants, cafés, bakeries and bars. Authenticated users can also add their own places, manage their own content, upload a photo, and share reviews and ratings with the community.

## 2. User Access & Permissions

### Guest (Not Authenticated)

A guest can access only the authentication flow:

- Login screen
- Register screen

A guest cannot manually navigate to the main application screens.

### Authenticated User

A logged-in user can access:

- Explore
- Add Place
- Profile
- Place Details
- Edit Place

Authenticated users can browse places, create places, add reviews and ratings, edit or delete their own reviews, and edit or delete places they own.

## 3. Authentication & Session Handling

### Authentication Flow

1. When the application starts, the Auth Context asks Supabase for the current session.
2. While the authentication state is loading, the application displays a loading indicator.
3. If there is no session, the Auth Navigator displays Login and Register.
4. After successful login or registration, Supabase updates the session and the Main App is displayed.
5. On logout, the Supabase session is cleared and the application returns to the authentication screens.

### Session Persistence

Supabase Auth uses AsyncStorage in the React Native client. `persistSession` and automatic token refresh are enabled, so the user remains logged in after restarting the application while the session is still valid.

## 4. Navigation Structure

### Root Navigation Logic

The root navigator chooses between:

- Auth Navigator for unauthenticated users
- Main App for authenticated users

### Main Navigation

The main application uses a Bottom Tab Navigator with three sections:

- Explore
- Add
- Profile

### Nested Navigation

The Explore tab contains a Native Stack Navigator with:

- Explore
- Place Details
- Edit Place

This provides composed navigation with a Stack Navigator nested inside the main tab navigation.

## 5. List → Details Flow

### List / Overview Screen

The Explore screen loads places from Supabase and displays them in a list. The list supports pull-to-refresh.

Each place shows basic information such as category, city, name, description and rating information.

### Details Screen

When the user presses a place, the application navigates to Place Details and passes the selected `placeId` through route parameters.

The details screen uses that ID to fetch the complete place and its reviews from Supabase.

## 6. Data Source & Backend

**Backend Type:** Real hosted backend using Supabase.

Supabase provides:

- Authentication
- PostgreSQL database
- Row Level Security
- Storage for uploaded place images

Application data is loaded over the network and is not hardcoded.

## 7. Data Operations (CRUD)

### Read (GET)

The Explore screen fetches the list of places from Supabase. Place Details fetches one specific place together with its reviews.

### Create (POST)

Authenticated users can create a place from Add Place. They can also create a review from Place Details.

### Update / Delete (Mutation)

Place owners can edit and delete their own places.

Review authors can edit and delete their own reviews.

After mutations, the application reloads or returns to the relevant screen so the updated server data is displayed.

## 8. Forms & Validation

Forms used in the application include:

- Login form
- Register form
- Add Place form
- Edit Place form
- Review form
- Review edit form

The app uses controlled text inputs together with non-text controls:

- Picker for place category
- Slider for review rating
- Image Picker for a place photo

## 9. Validation Rules

Examples of validated fields:

- **Username:** required and minimum 2 characters.
- **Email:** required and must contain `@`.
- **Password:** required and minimum 6 characters.
- **Place name:** required and minimum 2 characters.
- **Place description:** minimum 10 characters.
- **City:** minimum 2 characters.
- **Review comment:** minimum 5 characters.

The password has multiple validation rules: it is required and must contain at least 6 characters.

## 10. Native Device Features

### Used Native Feature

**Image Picker**

The Add Place screen uses Expo Image Picker to open the device image library. The selected image is previewed inside the app and then uploaded to the `place-images` Supabase Storage bucket.

The public image URL is stored in the `places.image_url` field and can be displayed with the place.

## 11. Typical User Flow

1. The user opens the application and registers or logs in.
2. The user browses the Explore list and opens a place.
3. The user reads reviews or submits a review using the rating slider.
4. The user can add a new place, select a category, choose a photo from the device and save the place.
5. The owner can open the created place and edit or delete it.
6. The user can log out from the Profile tab.

## 12. Error & Edge Case Handling

- Authentication errors from Supabase are displayed to the user.
- Forms validate user input before sending data.
- Network and database errors are caught and displayed instead of crashing the app.
- Loading indicators are displayed while remote data is being fetched.
- The Explore screen contains an empty state when there are no places.
- Place Details handles missing place data.
- Duplicate reviews are handled and the user is informed that the place was already reviewed.
- Delete operations require confirmation before removing content.

