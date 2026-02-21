# Smart Bookmark CRUD Application

Smart Bookmark is a full-stack web application built using Django, Django REST Framework, and Vanilla JavaScript for managing bookmarks with complete CRUD functionality.

## Installation

Use the package manager [pip](https://pip.pypa.io/en/stable/) to install the required dependencies.

```bash
pip install django djangorestframework django-cors-headers gunicorn
```

Clone the repository and navigate to the backend directory.

```bash
git clone https://github.com/yourusername/smart-bookmark.git
cd smart-bookmark/backend
```

Run migrations and start the development server.

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

Navigate to the `frontend` folder and open `index.html` in your browser.

## Usage

```bash
# Get all bookmarks
GET /api/bookmarks/

# Add a bookmark
POST /api/bookmarks/
{
  "title": "Google",
  "url": "https://google.com"
}

# Update a bookmark
PUT /api/bookmarks/1/
{
  "title": "Updated Title",
  "url": "https://updated-url.com"
}

# Delete a bookmark
DELETE /api/bookmarks/1/
```
