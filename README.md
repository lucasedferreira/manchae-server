# Manchae Backend API Documentation

## Overview

Manchae is a K-Pop photocard collection platform backend built with NestJS, PostgreSQL, and Prisma. This documentation covers all available API endpoints.

## Base URL

```
http://localhost:3000
```

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## API Endpoints

### Authentication Routes

#### POST /auth/signup

Create a new user account.

**Request Body:**
```json
{
  "username": "string (3-20 chars, letters/numbers/underscores only)",
  "email": "string (valid email)",
  "password": "string (min 6 chars)"
}
```

**Response:**
```json
{
  "user": {
    "id": "number",
    "username": "string",
    "email": "string",
    "avatarUrl": "string",
    "emoji": "string",
    "createdAt": "string (ISO date)"
  },
  "token": "string (JWT)"
}
```

#### POST /auth/login

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "usernameOrEmail": "string (username or email)",
  "password": "string"
}
```

**Response:**
```json
{
  "user": {
    "id": "number",
    "username": "string",
    "email": "string",
    "pronouns": "string",
    "bio": "string",
    "emoji": "string",
    "avatarUrl": "string",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)"
  },
  "token": "string (JWT)"
}
```

### User Routes

#### GET /users/:username

Get public user profile.

**Response:**
```json
{
  "id": "number",
  "username": "string",
  "pronouns": "string",
  "bio": "string",
  "emoji": "string",
  "avatarUrl": "string",
  "createdAt": "string (ISO date)",
  "binders": [
    {
      "id": "number",
      "name": "string",
      "icon": "string",
      "color": "string",
      "_count": { "photocards": "number" }
    }
  ],
  "photocards": [
    {
      "id": "number",
      "name": "string",
      "imageUrl": "string",
      "isForSale": "boolean",
      "createdAt": "string (ISO date)"
    }
  ],
  "groupsFollow": [
    {
      "id": "number",
      "name": "string",
      "isFavorite": "boolean"
    }
  ]
}
```

#### PUT /users/profile

Update authenticated user's profile. **(Requires Auth)**

**Request Body:**
```json
{
  "pronouns": "string (optional)",
  "bio": "string (optional, max 500 chars)",
  "emoji": "string (optional, 1-2 chars)",
  "avatarUrl": "string (optional, URL)"
}
```

**Response:**
```json
{
  "id": "number",
  "username": "string",
  "email": "string",
  "pronouns": "string",
  "bio": "string",
  "emoji": "string",
  "avatarUrl": "string",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)"
}
```

#### GET /users/profile/me

Get authenticated user's full profile. **(Requires Auth)**

**Response:**
```json
{
  "id": "number",
  "username": "string",
  "email": "string",
  "pronouns": "string",
  "bio": "string",
  "emoji": "string",
  "avatarUrl": "string",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)",
  "binders": [
    {
      "id": "number",
      "name": "string",
      "icon": "string",
      "color": "string",
      "_count": { "photocards": "number" }
    }
  ],
  "groupsFollow": [
    {
      "id": "number",
      "name": "string",
      "isFavorite": "boolean"
    }
  ]
}
```

### Binder Routes **(All require Auth)**

#### POST /binders

Create a new binder.

**Request Body:**
```json
{
  "name": "string (1-50 chars)",
  "icon": "string (1-2 chars, emoji)",
  "color": "string (optional, hex color)"
}
```

**Response:**
```json
{
  "id": "number",
  "userId": "number",
  "name": "string",
  "icon": "string",
  "color": "string",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)",
  "_count": { "photocards": "number" }
}
```

#### GET /binders

Get all binders for authenticated user.

**Response:**
```json
[
  {
    "id": "number",
    "userId": "number",
    "name": "string",
    "icon": "string",
    "color": "string",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)",
    "_count": { "photocards": "number" }
  }
]
```

#### GET /binders/:id

Get specific binder with its photocards.

**Response:**
```json
{
  "id": "number",
  "userId": "number",
  "name": "string",
  "icon": "string",
  "color": "string",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)",
  "_count": { "photocards": "number" },
  "photocards": [
    {
      "id": "number",
      "name": "string",
      "imageUrl": "string",
      "isForSale": "boolean",
      "createdAt": "string (ISO date)",
      "updatedAt": "string (ISO date)"
    }
  ]
}
```

#### PATCH /binders/:id

Update a binder.

**Request Body:**
```json
{
  "name": "string (optional, 1-50 chars)",
  "icon": "string (optional, 1-2 chars)",
  "color": "string (optional, hex color)"
}
```

**Response:**
```json
{
  "id": "number",
  "userId": "number",
  "name": "string",
  "icon": "string",
  "color": "string",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)",
  "_count": { "photocards": "number" }
}
```

#### DELETE /binders/:id

Delete a binder.

**Response:** HTTP 200 OK

### Photocard Routes

#### POST /photocards **(Requires Auth)**

Create a new photocard.

**Request Body:**
```json
{
  "name": "string (optional)",
  "imageUrl": "string (required, URL)",
  "isForSale": "boolean (optional, default: false)",
  "binderId": "number (optional)"
}
```

**Response:**
```json
{
  "id": "number",
  "binderId": "number",
  "userId": "number",
  "name": "string",
  "imageUrl": "string",
  "isForSale": "boolean",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)"
}
```

#### GET /photocards **(Requires Auth)**

Get all photocards for authenticated user with optional filters.

**Query Parameters:**
- `sale` (boolean) - Filter by sale status
- `binder` (number) - Filter by binder ID
- `q` (string) - Search by name

**Response:**
```json
[
  {
    "id": "number",
    "binderId": "number",
    "userId": "number",
    "name": "string",
    "imageUrl": "string",
    "isForSale": "boolean",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)",
    "binder": {
      "id": "number",
      "name": "string",
      "icon": "string",
      "color": "string"
    }
  }
]
```

#### GET /photocards/:id **(Requires Auth)**

Get specific photocard.

**Response:**
```json
{
  "id": "number",
  "binderId": "number",
  "userId": "number",
  "name": "string",
  "imageUrl": "string",
  "isForSale": "boolean",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)",
  "binder": {
    "id": "number",
    "name": "string",
    "icon": "string",
    "color": "string"
  },
  "user": {
    "id": "number",
    "username": "string",
    "avatarUrl": "string",
    "emoji": "string"
  }
}
```

#### PATCH /photocards/:id **(Requires Auth)**

Update a photocard.

**Request Body:**
```json
{
  "name": "string (optional)",
  "imageUrl": "string (optional, URL)",
  "isForSale": "boolean (optional)",
  "binderId": "number (optional)"
}
```

**Response:**
```json
{
  "id": "number",
  "binderId": "number",
  "userId": "number",
  "name": "string",
  "imageUrl": "string",
  "isForSale": "boolean",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)"
}
```

#### DELETE /photocards/:id **(Requires Auth)**

Delete a photocard.

**Response:** HTTP 200 OK

#### GET /photocards/user/:username/sales

Get photocards for sale by username (public endpoint).

**Query Parameters:**
- `binder` (number) - Filter by binder ID
- `q` (string) - Search by name

**Response:**
```json
[
  {
    "id": "number",
    "binderId": "number",
    "userId": "number",
    "name": "string",
    "imageUrl": "string",
    "isForSale": "boolean",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)",
    "binder": {
      "id": "number",
      "name": "string",
      "icon": "string",
      "color": "string"
    },
    "user": {
      "id": "number",
      "username": "string",
      "avatarUrl": "string",
      "emoji": "string"
    }
  }
]
```

### Wishlist Routes

#### POST /wishlist **(Requires Auth)**

Add item to wishlist.

**Request Body:**
```json
{
  "name": "string (optional)",
  "imageUrl": "string (required, URL)"
}
```

**Response:**
```json
{
  "id": "number",
  "userId": "number",
  "name": "string",
  "imageUrl": "string",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)"
}
```

#### GET /wishlist **(Requires Auth)**

Get authenticated user's wishlist.

**Response:**
```json
[
  {
    "id": "number",
    "userId": "number",
    "name": "string",
    "imageUrl": "string",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)"
  }
]
```

#### GET /wishlist/:id **(Requires Auth)**

Get specific wishlist item.

**Response:**
```json
{
  "id": "number",
  "userId": "number",
  "name": "string",
  "imageUrl": "string",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)"
}
```

#### PATCH /wishlist/:id **(Requires Auth)**

Update wishlist item.

**Request Body:**
```json
{
  "name": "string (optional)",
  "imageUrl": "string (optional, URL)"
}
```

**Response:**
```json
{
  "id": "number",
  "userId": "number",
  "name": "string",
  "imageUrl": "string",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)"
}
```

#### DELETE /wishlist/:id **(Requires Auth)**

Delete wishlist item.

**Response:** HTTP 200 OK

#### GET /wishlist/user/:username

Get user's public wishlist.

**Response:**
```json
[
  {
    "id": "number",
    "userId": "number",
    "name": "string",
    "imageUrl": "string",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)"
  }
]
```

### Upload Routes **(Requires Auth)**

#### POST /uploads/image

Upload image to ImgBB and get URL.

**Request:** multipart/form-data with file field

**Response:**
```json
{
  "imageUrl": "string (URL)",
  "deleteUrl": "string (URL)"
}
```

### Preview Routes (Open Graph)

#### GET /preview/:username

Get HTML with Open Graph tags for user profile.

#### GET /preview/:username/sales

Get HTML with Open Graph tags for sales page.

#### GET /preview/:username/wishlist

Get HTML with Open Graph tags for wishlist page.

## Error Responses

All endpoints return standardized error responses:

```json
{
  "statusCode": "number",
  "message": "string",
  "error": "string"
}
```

Common status codes:
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

## Rate Limiting

Upload endpoints are rate-limited to prevent abuse.

## File Upload Limits

- Max file size: 5MB
- Allowed types: JPEG, PNG, WebP, GIF

## Environment Variables

Required environment variables:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT signing
- `JWT_EXPIRATION` - JWT expiration time
- `IMGBB_API_KEY` - ImgBB API key for image uploads
- `FRONTEND_URL` - Frontend URL for CORS and redirects

## Database Schema

The PostgreSQL database includes tables for:
- Users
- Group Follows
- Binders
- Photocards
- Wishlist Items

All relationships use CASCADE delete for data integrity.

## Development

```bash
# Start development server
npm run start:dev

# Run migrations
npx prisma migrate dev

# Generate Prisma client
npx prisma generate

# Open Prisma Studio
npx prisma studio

# Run tests
npm run test
```

## Production

```bash
# Build application
npm run build

# Start production server
npm run start:prod

# Run migrations in production
npx prisma migrate deploy
```
