from django.urls import path
from . import views

app_name = "studenthub"
urlpatterns = [
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
    path("students/", views.students, name="students"),
    path("students/add/", views.add_student, name="add_student"),
    path("courses/", views.courses, name="courses"),
    path("contact/", views.contact, name="contact"),
]
