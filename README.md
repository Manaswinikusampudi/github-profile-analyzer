# GitHub Profile Analyzer API

## Overview

GitHub Profile Analyzer API is a backend application built using Node.js, Express.js, MySQL, and GitHub Public API. It allows users to analyze GitHub profiles, store profile insights in a MySQL database, and retrieve stored profile information through REST APIs.

## Tech Stack

* Node.js
* Express.js
* MySQL
* GitHub Public API
* Axios
* Dotenv
* Nodemon

## Installation

1. Clone the repository

```bash
git clone <repository-url>
```

2. Navigate to project folder

```bash
cd github-profile-analyzer
```

3. Install dependencies

```bash
npm install
```

4. Configure .env file

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=github_analyzer
```

5. Start the server

```bash
npm run dev
```

## API Endpoints

### Analyze GitHub Profile

POST

```http
/api/github/analyze/:username
```

### Get All Profiles

GET

```http
/api/github/profiles
```

### Get Single Profile

GET

```http
/api/github/profiles/:username
```

## Database Schema

Table: profiles

* id
* github_username
* name
* followers
* following_count
* public_repos
* public_gists
* account_created
* profile_url
* analyzed_at

## Sample Username

octocat

## Author

Manaswini Kusampudi
