const employees = [
  { 
    id: 1,
    firstName: "Dnyaneshwar",
    email: "employee1@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create a responsive login page using React and Tailwind CSS.",
        taskDate: "2026-12-20",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Navbar",
        taskDescription: "Build a responsive navigation bar for the website.",
        taskDate: "2026-12-15",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix Login Bug",
        taskDescription: "Resolve the authentication issue in the login form.",
        taskDate: "2026-12-14",
        category: "Bug Fixing"
      }
    ]
  },

  {
    id: 2,
    firstName: "Rahul",
    email: "employee2@gmail.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Build Dashboard",
        taskDescription: "Develop the employee dashboard with task statistics.",
        taskDate: "2026-12-21",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Design Profile Card",
        taskDescription: "Create a reusable employee profile card component.",
        taskDate: "2026-12-16",
        category: "Design"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Footer",
        taskDescription: "Design and implement a responsive website footer.",
        taskDate: "2026-12-22",
        category: "Development"
      }
    ]
  },

  {
    id: 3,
    firstName: "Amit",
    email: "employee3@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Develop Contact Form",
        taskDescription: "Build a contact form with name, email and message fields.",
        taskDate: "2026-12-23",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Website UI",
        taskDescription: "Improve the website layout and overall user experience.",
        taskDate: "2026-12-17",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Connect the frontend with the employee API.",
        taskDate: "2026-12-13",
        category: "API"
      }
    ]
  },

  {
    id: 4,
    firstName: "Sagar",
    email: "employee4@gmail.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Registration Page",
        taskDescription: "Develop a registration page with form validation.",
        taskDate: "2026-12-24",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix CSS Issues",
        taskDescription: "Fix responsive design issues on mobile screens.",
        taskDate: "2026-12-18",
        category: "Bug Fixing"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Sidebar",
        taskDescription: "Build a reusable dashboard sidebar component.",
        taskDate: "2026-12-25",
        category: "Design"
      }
    ]
  },

  {
    id: 5,
    firstName: "Priya",
    email: "employee5@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Task Management Page",
        taskDescription: "Create a page to display and manage employee tasks.",
        taskDate: "2026-12-26",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Login Validation",
        taskDescription: "Add email and password validation to the login form.",
        taskDate: "2026-12-19",
        category: "Authentication"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Test Dashboard",
        taskDescription: "Perform dashboard testing and report existing issues.",
        taskDate: "2026-12-12",
        category: "Testing"
      }
    ]
  }
];



const admin = [
  {
    id: 1,
    firstName: "Rohit",
    email: "admin@gmail.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  return { employees, admin };
};

export const getTaskNumbers = (tasks = []) => {
  return {
    newTask: tasks.filter((task) => task.newTask).length,

    completed: tasks.filter((task) => task.completed).length,

    accepted: tasks.filter(
      (task) => task.active && !task.newTask
    ).length,

    failed: tasks.filter((task) => task.failed).length
  };
};