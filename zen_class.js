// CREATE DATABASE
use("zen_class_programme")

// ================= USERS =================
db.users.insertMany([
{
  user_id: 1,
  name: "Arun Kumar",
  email: "arun@example.com",
  batch: "B42WD",
  mentor_id: 101,
  placement_status: "appeared"
},
{
  user_id: 2,
  name: "Priya Sharma",
  email: "priya@example.com",
  batch: "B42WD",
  mentor_id: 101,
  placement_status: "not appeared"
},
{
  user_id: 3,
  name: "Rahul Verma",
  email: "rahul@example.com",
  batch: "B42WD",
  mentor_id: 102,
  placement_status: "appeared"
}
])

// ================= CODEKATA =================
db.codekata.insertMany([
{
  user_id: 1,
  problems_solved: 120
},
{
  user_id: 2,
  problems_solved: 85
},
{
  user_id: 3,
  problems_solved: 150
}
])

// ================= ATTENDANCE =================
db.attendance.insertMany([
{
  user_id: 1,
  topic_id: 201,
  date: ISODate("2020-10-16"),
  status: "present"
},
{
  user_id: 2,
  topic_id: 202,
  date: ISODate("2020-10-20"),
  status: "absent"
},
{
  user_id: 3,
  topic_id: 203,
  date: ISODate("2020-10-25"),
  status: "absent"
}
])

// ================= TOPICS =================
db.topics.insertMany([
{
  topic_id: 201,
  topic_name: "HTML and CSS",
  taught_date: ISODate("2020-10-05")
},
{
  topic_id: 202,
  topic_name: "JavaScript Basics",
  taught_date: ISODate("2020-10-16")
},
{
  topic_id: 203,
  topic_name: "MongoDB Introduction",
  taught_date: ISODate("2020-10-25")
}
])

// ================= TASKS =================
db.tasks.insertMany([
{
  task_id: 301,
  topic_id: 201,
  task_name: "Responsive webpage",
  assigned_date: ISODate("2020-10-05"),
  submissions: [
    { user_id: 1, submitted: true },
    { user_id: 2, submitted: true },
    { user_id: 3, submitted: false }
  ]
},
{
  task_id: 302,
  topic_id: 202,
  task_name: "JavaScript task",
  assigned_date: ISODate("2020-10-16"),
  submissions: [
    { user_id: 1, submitted: true },
    { user_id: 2, submitted: false },
    { user_id: 3, submitted: true }
  ]
}
])

// ================= COMPANY DRIVES =================
db.company_drives.insertMany([
{
  drive_id: 401,
  company_name: "Zoho",
  drive_date: ISODate("2020-10-16"),
  appeared_students: [1,3]
},
{
  drive_id: 402,
  company_name: "Amazon",
  drive_date: ISODate("2020-10-22"),
  appeared_students: [1]
}
])

// ================= MENTORS =================
db.mentors.insertMany([
{
  mentor_id: 101,
  mentor_name: "Suresh Kumar",
  mentees: [1,2,4,5,6,7,8,9,10,11,12,13,14,15,16,17]
},
{
  mentor_id: 102,
  mentor_name: "Meena Raj",
  mentees: [3,18]
}
])