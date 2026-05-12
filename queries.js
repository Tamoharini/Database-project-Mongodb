```javascript
// USE DATABASE
use("zen_class_programme")

// ======================================================
// 1. Find all topics and tasks taught in October 2020
// ======================================================

db.topics.find({
  taught_date: {
    $gte: ISODate("2020-10-01"),
    $lte: ISODate("2020-10-31")
  }
})

db.tasks.find({
  assigned_date: {
    $gte: ISODate("2020-10-01"),
    $lte: ISODate("2020-10-31")
  }
})


// ======================================================
// 2. Find all company drives between 15-Oct-2020 and 31-Oct-2020
// ======================================================

db.company_drives.find({
  drive_date: {
    $gte: ISODate("2020-10-15"),
    $lte: ISODate("2020-10-31")
  }
})


// ======================================================
// 3. Find all company drives and students who appeared
// ======================================================

db.company_drives.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "appeared_students",
      foreignField: "user_id",
      as: "students"
    }
  },
  {
    $project: {
      _id: 0,
      company_name: 1,
      drive_date: 1,
      "students.name": 1
    }
  }
])


// ======================================================
// 4. Find number of problems solved by each user
// ======================================================

db.codekata.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "user_id",
      as: "user_details"
    }
  },
  {
    $project: {
      _id: 0,
      user_name: { $arrayElemAt: ["$user_details.name", 0] },
      problems_solved: 1
    }
  }
])


// ======================================================
// 5. Find all mentors with more than 15 mentees
// ======================================================

db.mentors.find({
  $expr: {
    $gt: [{ $size: "$mentees" }, 15]
  }
})


// ======================================================
// 6. Find users who were absent
// ======================================================

db.attendance.aggregate([
  {
    $match: {
      status: "absent"
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "user_id",
      as: "user"
    }
  },
  {
    $project: {
      _id: 0,
      user_name: { $arrayElemAt: ["$user.name", 0] },
      date: 1,
      status: 1
    }
  }
])


// ======================================================
// 7. Find users who did not submit tasks
// ======================================================

db.tasks.aggregate([
  {
    $unwind: "$submissions"
  },
  {
    $match: {
      "submissions.submitted": false
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "submissions.user_id",
      foreignField: "user_id",
      as: "user"
    }
  },
  {
    $project: {
      _id: 0,
      task_name: 1,
      student_name: { $arrayElemAt: ["$user.name", 0] }
    }
  }
])


// ======================================================
// 8. Find users who appeared for placements
// ======================================================

db.users.find({
  placement_status: "appeared"
})


// ======================================================
// 9. Find topics covered for each student
// ======================================================

db.attendance.aggregate([
  {
    $lookup: {
      from: "topics",
      localField: "topic_id",
      foreignField: "topic_id",
      as: "topic"
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "user_id",
      as: "user"
    }
  },
  {
    $project: {
      _id: 0,
      student_name: { $arrayElemAt: ["$user.name", 0] },
      topic_name: { $arrayElemAt: ["$topic.topic_name", 0] },
      attendance_status: "$status"
    }
  }
])


// ======================================================
// 10. Find total students assigned to each mentor
// ======================================================

db.mentors.aggregate([
  {
    $project: {
      _id: 0,
      mentor_name: 1,
      total_mentees: {
        $size: "$mentees"
      }
    }
  }
])
```
