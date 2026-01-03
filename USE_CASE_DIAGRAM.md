# CalmConnect - Use Case Diagram

## 🎯 System Use Case Overview

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              CALMCONNECT USE CASE DIAGRAM                           │
│                              Mental Wellness Platform                               │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                    ACTORS                                           │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │   Primary   │  │   Secondary │  │   External  │  │   System    │            │
│  │   Actors    │  │   Actors    │  │   Actors    │  │   Actors    │            │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘            │
│                                                                                     │
│  • User (Patient)    • Counsellor      • Google OAuth    • Gemini AI              │
│  • Admin             • Family Member   • Twilio SMS      • Payment Gateway        │
│  • Support Staff     • Care Provider   • Gmail SMTP      • Wearable APIs          │
│                      • Researcher      • Health APIs     • Database System        │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 🔐 Authentication & User Management Use Cases

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              AUTHENTICATION USE CASES                              │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │    User     │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Register Account                                                     │
│        │     ├───► Email Registration                                             │
│        │     ├───► Google OAuth Registration                                      │
│        │     └───► Phone Number Registration                                      │
│        │                                                                           │
│        ├───► Login to System                                                      │
│        │     ├───► Email/Password Login                                           │
│        │     ├───► Google OAuth Login                                             │
│        │     └───► Phone OTP Login                                                │
│        │                                                                           │
│        ├───► Verify Email Address                                                 │
│        ├───► Reset Password                                                       │
│        ├───► Update Profile Information                                           │
│        ├───► Manage Privacy Settings                                              │
│        └───► Logout from System                                                   │
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │    Admin    │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Manage User Accounts                                                 │
│        ├───► View System Analytics                                                │
│        ├───► Monitor System Health                                                │
│        └───► Manage System Settings                                               │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 🧠 Mental Health Management Use Cases

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              MENTAL HEALTH USE CASES                               │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │    User     │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► CBT Thought Journaling                                               │
│        │     ├───► Record Negative Thoughts                                       │
│        │     ├───► Identify Emotions                                              │
│        │     ├───► Gather Evidence For/Against                                    │
│        │     ├───► Reframe Thoughts                                               │
│        │     └───► Track Progress Over Time                                       │
│        │                                                                           │
│        ├───► Social Exposure Therapy                                              │
│        │     ├───► Set Exposure Goals                                             │
│        │     ├───► Record Exposure Activities                                     │
│        │     ├───► Track Anxiety Levels                                           │
│        │     └───► Monitor Progress                                               │
│        │                                                                           │
│        ├───► Mood Tracking                                                        │
│        │     ├───► Daily Mood Check-ins                                           │
│        │     ├───► Mood Pattern Analysis                                          │
│        │     └───► Mood History Review                                            │
│        │                                                                           │
│        ├───► Empathy Check-ins                                                    │
│        │     ├───► Self-Compassion Exercises                                      │
│        │     ├───► Emotional Awareness Tracking                                   │
│        │     └───► Compassion Development                                         │
│        │                                                                           │
│        ├───► AI-Powered Guidance                                                  │
│        │     ├───► Get CBT Guidance                                               │
│        │     ├───► Receive Mood Support                                           │
│        │     ├───► Get Exposure Motivation                                        │
│        │     └───► Access Personalized Insights                                   │
│        │                                                                           │
│        └───► View Mental Health Analytics                                         │
│              ├───► Progress Charts                                                │
│              ├───► Pattern Recognition                                            │
│              └───► Trend Analysis                                                 │
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │  Counsellor │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Review Patient Progress                                               │
│        ├───► Access Patient Data (with consent)                                   │
│        └───► Provide Professional Guidance                                        │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 🏃‍♀️ Wellness & Activity Tracking Use Cases

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              WELLNESS USE CASES                                    │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │    User     │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Activity Tracking                                                    │
│        │     ├───► Log Physical Activities                                        │
│        │     ├───► Track Exercise Duration                                        │
│        │     ├───► Record Steps Count                                             │
│        │     ├───► Monitor Activity Intensity                                     │
│        │     └───► Set Activity Goals                                             │
│        │                                                                           │
│        ├───► Sleep Monitoring                                                     │
│        │     ├───► Track Sleep Duration                                           │
│        │     ├───► Monitor Sleep Quality                                          │
│        │     ├───► Record Sleep Patterns                                          │
│        │     └───► Analyze Sleep Trends                                           │
│        │                                                                           │
│        ├───► Heart Rate Monitoring                                                │
│        │     ├───► Track Resting Heart Rate                                       │
│        │     ├───► Monitor Active Heart Rate                                      │
│        │     ├───► Record Exercise Heart Rate                                     │
│        │     └───► Analyze Heart Rate Patterns                                    │
│        │                                                                           │
│        ├───► Nutrition Logging                                                    │
│        │     ├───► Record Meal Types                                              │
│        │     ├───► Track Nutritional Intake                                       │
│        │     ├───► Monitor Eating Patterns                                        │
│        │     └───► Set Nutrition Goals                                            │
│        │                                                                           │
│        ├───► Wearable Device Integration                                          │
│        │     ├───► Connect Fitbit Device                                          │
│        │     ├───► Connect Apple Health                                           │
│        │     ├───► Connect Google Fit                                             │
│        │     ├───► Sync Health Data                                               │
│        │     └───► Manage Device Connections                                      │
│        │                                                                           │
│        └───► View Wellness Analytics                                              │
│              ├───► Activity Progress Charts                                       │
│              ├───► Sleep Quality Analysis                                         │
│              ├───► Heart Rate Trends                                              │
│              └───► Nutrition Insights                                             │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 👥 Counselling & Professional Support Use Cases

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              COUNSELLING USE CASES                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │    User     │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Browse Counsellor Directory                                          │
│        │     ├───► View Counsellor Profiles                                       │
│        │     ├───► Read Specializations                                           │
│        │     ├───► Check Availability                                             │
│        │     └───► Read Reviews and Ratings                                       │
│        │                                                                           │
│        ├───► Book Counselling Sessions                                            │
│        │     ├───► Select Counsellor                                              │
│        │     ├───► Choose Time Slot                                               │
│        │     ├───► Book Appointment                                               │
│        │     └───► Receive Confirmation                                           │
│        │                                                                           │
│        ├───► Manage Appointments                                                  │
│        │     ├───► View Upcoming Sessions                                         │
│        │     ├───► Reschedule Appointments                                        │
│        │     ├───► Cancel Appointments                                            │
│        │     └───► Join Virtual Sessions                                          │
│        │                                                                           │
│        ├───► Track Counselling Progress                                           │
│        │     ├───► View Session History                                           │
│        │     ├───► Access Session Notes                                           │
│        │     └───► Monitor Progress Over Time                                     │
│        │                                                                           │
│        └───► Payment Management                                                   │
│              ├───► Process Payments                                               │
│              ├───► View Payment History                                           │
│              └───► Manage Payment Methods                                         │
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │  Counsellor │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Manage Profile                                                       │
│        │     ├───► Update Personal Information                                    │
│        │     ├───► Set Specializations                                            │
│        │     ├───► Update Availability                                            │
│        │     └───► Set Session Rates                                              │
│        │                                                                           │
│        ├───► Manage Appointments                                                  │
│        │     ├───► View Appointment Schedule                                      │
│        │     ├───► Accept/Decline Requests                                        │
│        │     ├───► Conduct Sessions                                               │
│        │     └───► Record Session Notes                                           │
│        │                                                                           │
│        ├───► Patient Management                                                   │
│        │     ├───► View Patient Profiles                                          │
│        │     ├───► Access Patient Progress                                        │
│        │     └───► Communicate with Patients                                      │
│        │                                                                           │
│        └───► Financial Management                                                 │
│              ├───► View Earnings                                                  │
│              ├───► Process Payments                                               │
│              └───► Generate Reports                                               │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 🏆 Gamification & Progress Tracking Use Cases

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              GAMIFICATION USE CASES                                │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │    User     │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Achievement System                                                   │
│        │     ├───► Unlock Badges                                                  │
│        │     ├───► Earn Points                                                    │
│        │     ├───► Complete Challenges                                            │
│        │     └───► View Achievement History                                       │
│        │                                                                           │
│        ├───► Progress Tracking                                                    │
│        │     ├───► View Progress Charts                                           │
│        │     ├───► Track Milestones                                               │
│        │     ├───► Monitor Goals                                                  │
│        │     └───► Celebrate Achievements                                         │
│        │                                                                           │
│        ├───► Streak Monitoring                                                    │
│        │     ├───► Track Daily Streaks                                            │
│        │     ├───► Maintain Consistency                                           │
│        │     ├───► Break Streak Records                                           │
│        │     └───► Receive Streak Rewards                                         │
│        │                                                                           │
│        ├───► Goal Setting                                                         │
│        │     ├───► Set Mental Health Goals                                        │
│        │     ├───► Set Activity Goals                                             │
│        │     ├───► Set Wellness Goals                                             │
│        │     └───► Track Goal Progress                                            │
│        │                                                                           │
│        └───► Social Features                                                      │
│              ├───► Share Achievements (Optional)                                  │
│              ├───► Connect with Friends                                           │
│              └───► Join Support Groups                                            │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 🤖 AI & Analytics Use Cases

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              AI & ANALYTICS USE CASES                              │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │    User     │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► AI-Powered Insights                                                  │
│        │     ├───► Receive Personalized Guidance                                  │
│        │     ├───► Get Mood Analysis                                              │
│        │     ├───► Access CBT Recommendations                                     │
│        │     └───► Receive Exposure Therapy Tips                                  │
│        │                                                                           │
│        ├───► Health Analytics                                                     │
│        │     ├───► View Mental Health Trends                                      │
│        │     ├───► Analyze Activity Patterns                                      │
│        │     ├───► Monitor Sleep Quality Trends                                   │
│        │     └───► Track Wellness Metrics                                         │
│        │                                                                           │
│        ├───► Predictive Analytics                                                 │
│        │     ├───► Mood Prediction                                                │
│        │     ├───► Relapse Prevention                                             │
│        │     ├───► Optimal Activity Timing                                        │
│        │     └───► Personalized Recommendations                                   │
│        │                                                                           │
│        └───► Data Export                                                          │
│              ├───► Export Journal Entries                                         │
│              ├───► Download Progress Reports                                       │
│              └───► Share Data with Healthcare Providers                            │
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │ Gemini AI   │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Process User Queries                                                 │
│        ├───► Generate Personalized Responses                                      │
│        ├───► Analyze User Data                                                    │
│        └───► Provide Evidence-Based Guidance                                      │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 📱 System Administration Use Cases

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              ADMINISTRATION USE CASES                              │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │    Admin    │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► User Management                                                      │
│        │     ├───► View All Users                                                 │
│        │     ├───► Manage User Accounts                                           │
│        │     ├───► Handle User Issues                                             │
│        │     └───► Monitor User Activity                                          │
│        │                                                                           │
│        ├───► Counsellor Management                                                │
│        │     ├───► Approve Counsellor Applications                                │
│        │     ├───► Manage Counsellor Profiles                                     │
│        │     ├───► Monitor Counsellor Performance                                 │
│        │     └───► Handle Counsellor Issues                                       │
│        │                                                                           │
│        ├───► System Monitoring                                                    │
│        │     ├───► Monitor System Health                                          │
│        │     ├───► Track Performance Metrics                                      │
│        │     ├───► Monitor AI Service Status                                      │
│        │     └───► Handle System Issues                                           │
│        │                                                                           │
│        ├───► Data Management                                                      │
│        │     ├───► Backup User Data                                               │
│        │     ├───► Manage Data Retention                                          │
│        │     ├───► Handle Data Requests                                           │
│        │     └───► Ensure Data Privacy                                            │
│        │                                                                           │
│        └───► Analytics & Reporting                                                │
│              ├───► Generate System Reports                                        │
│              ├───► Analyze User Engagement                                        │
│              ├───► Monitor Feature Usage                                          │
│              └───► Track Platform Performance                                     │
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │ Support Staff│                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Handle User Support Requests                                         │
│        ├───► Provide Technical Assistance                                         │
│        ├───► Escalate Issues to Admin                                             │
│        └───► Maintain Support Documentation                                       │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 🔄 System Integration Use Cases

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              INTEGRATION USE CASES                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────┐                                                                   │
│  │ External    │                                                                   │
│  │ Systems     │                                                                   │
│  └─────────────┘                                                                   │
│        │                                                                           │
│        ├───► Authentication Services                                              │
│        │     ├───► Google OAuth Integration                                       │
│        │     ├───► Email Verification                                             │
│        │     └───► SMS Verification                                               │
│        │                                                                           │
│        ├───► Payment Processing                                                   │
│        │     ├───► Stripe Payment Gateway                                         │
│        │     ├───► Razorpay Integration                                           │
│        │     └───► Payment Verification                                           │
│        │                                                                           │
│        ├───► Health Device Integration                                            │
│        │     ├───► Fitbit API Integration                                         │
│        │     ├───► Apple Health Integration                                       │
│        │     ├───► Google Fit Integration                                         │
│        │     └───► Data Synchronization                                           │
│        │                                                                           │
│        ├───► Communication Services                                               │
│        │     ├───► Email Notifications                                            │
│        │     ├───► SMS Alerts                                                     │
│        │     └───► Push Notifications                                             │
│        │                                                                           │
│        └───► AI Services                                                          │
│              ├───► Gemini AI Integration                                          │
│              ├───► Natural Language Processing                                     │
│              └───► Machine Learning Analytics                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 📊 Use Case Relationships & Dependencies

### **Primary Use Case Dependencies**
- **Authentication** is required for all user-specific use cases
- **Mental Health Tracking** depends on **User Registration** and **Profile Setup**
- **Counselling Booking** requires **Counsellor Directory** access
- **AI Guidance** depends on **Mental Health Data** collection
- **Wearable Integration** requires **Device Authentication**

### **Include Relationships**
- **Register Account** includes **Email Verification**
- **Book Session** includes **Payment Processing**
- **AI Guidance** includes **Data Analysis**
- **Export Data** includes **Data Formatting**

### **Extend Relationships**
- **Emergency Support** extends **Mood Tracking**
- **Advanced Analytics** extends **Progress Tracking**
- **Group Therapy** extends **Counselling Sessions**
- **Family Sharing** extends **Progress Tracking**

This comprehensive use case diagram demonstrates the extensive functionality of the CalmConnect platform, covering all aspects from user authentication to advanced AI-powered mental health support, wellness tracking, professional counselling, and system administration.






