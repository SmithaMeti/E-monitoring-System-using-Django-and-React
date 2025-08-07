from django.db import models
from django.contrib.auth.models import User
# Create your models here.


class Social(models.Model):
    class Category(models.TextChoices):
        GENERAL = "General","General"
        HOUSING = 'Housing', 'Housing'
        EDUCATION = 'Education', 'Education'
        HEALTHCARE = 'Healthcare', 'Healthcare'
        OTHERS = 'Others', 'Others'

    class Severity(models.TextChoices):
        LOW = "Low","Low"
        MEDIUM = "Medium","Medium"
        HIGH = "High","High"
        CRITICAL = "Critical","Critical"

    class Status(models.TextChoices):
        SUBMITTED = "Submitted","Submitted"
        OPENED = "Opened","Opened"
        IN_PROGRESS = "In-Progress","In-Progress"
        RESOLVED = "Resolved","Resolved"

    title = models.CharField(max_length=100)
    description = models.TextField()
    category = models.CharField(
        max_length=14,
        choices=Category.choices,
        default=Category.GENERAL
    )
    severity = models.CharField(
        max_length=14,
        choices=Severity.choices,
        default=Severity.LOW
    )
    status = models.CharField(
        max_length=15,
        choices = Status.choices,
        default=Status.SUBMITTED
    )
    location = models.CharField(blank=True,max_length=300, help_text="e.g., City Hall, Main Street Park, Online")
    image = models.ImageField(upload_to = 'issue_images/',blank=True,null = True)
    created_at = models.DateTimeField(auto_now_add=True)
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name="social")
    def __str__(self):
        return self.title




# class SocialForm(models.Model):
#     class Meta:
#         model = Social
#         fields = ["id","title","description","category","severity","location"]

#         def __init__(self, *args, **kwargs):
#         super(SocialForm, self).__init__(*args, **kwargs)
#         self.fields['category'].empty_label = "Select a category"
#         self.fields['category'].required = True
#         self.fields['severity'].empty_label = "Select severity"
#         self.fields['severity'].required = True