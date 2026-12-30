from django.shortcuts import render

def home(request):
    return render(request, "studenthub/index.html")

def about(request):
    return render(request, "studenthub/about.html")

def students(request):
    return render(request, "studenthub/students.html")

def add_student(request):
    return render(request, "studenthub/add-student.html")

def courses(request):
    return render(request, "studenthub/courses.html")

def contact(request):
    return render(request, "studenthub/contact.html")
