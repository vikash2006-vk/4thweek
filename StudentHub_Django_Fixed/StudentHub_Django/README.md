# StudentHub — Django version

Responsive multi-page StudentHub website converted from the supplied HTML/CSS/JavaScript project. Django handles page routing and rendering; Bootstrap and the original front-end behavior are retained.

## Pages and routes
- Home: `/`
- About: `/about/`
- Students: `/students/`
- Add Student: `/students/add/`
- Courses: `/courses/`
- Contact: `/contact/`

## Run on Windows (VS Code)
1. Extract this folder and open `StudentHub_Django` in VS Code.
2. Open Terminal → New Terminal.
3. Create a virtual environment: `py -m venv venv`
4. Activate it: `.\venv\Scripts\activate`
5. Install Django: `pip install -r requirements.txt`
6. Initialize the database: `python manage.py migrate`
7. Start the server: `python manage.py runserver`
8. Open `http://127.0.0.1:8000/` in your browser.

Stop the server with `Ctrl+C`.

## Notes
- Student records continue to use browser `localStorage`, matching the original front end; they are not stored in the Django database.
- The contact form continues to send a demo POST request to JSONPlaceholder.
- Bootstrap is loaded from a CDN, so internet access is needed for Bootstrap styling and responsive navigation.
- This is a development configuration. Change `SECRET_KEY`, set `DEBUG=False`, and configure `ALLOWED_HOSTS` before deployment.
