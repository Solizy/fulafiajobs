// Simple JSON-based database system for the Job Board Application
class JobBoardDatabase {
    constructor() {
        this.dbName = 'jobBoardDB';
        this.initializeDatabase();
    }

    // Initialize database with default structure
    initializeDatabase() {
        if (!localStorage.getItem(this.dbName)) {
            const initialDB = {
                users: [],
                jobs: [
                    {
                        id: 1,
                        title: "Frontend Developer",
                        company: "Techify Ltd",
                        location: "Remote",
                        type: "Full Time",
                        description: "We are looking for a skilled Frontend Developer to join our team.",
                        requirements: ["React", "JavaScript", "CSS", "HTML"],
                        salary: "₦150,000 - ₦250,000",
                        datePosted: "2024-01-15",
                        applicationDeadline: "2024-02-15"
                    },
                    {
                        id: 2,
                        title: "UI/UX Designer",
                        company: "PixelPro",
                        location: "Lagos",
                        type: "Hybrid",
                        description: "Creative UI/UX Designer needed to design user-friendly interfaces.",
                        requirements: ["Figma", "Adobe XD", "Photoshop", "User Research"],
                        salary: "₦120,000 - ₦200,000",
                        datePosted: "2024-01-10",
                        applicationDeadline: "2024-02-10"
                    },
                    {
                        id: 3,
                        title: "Backend Developer",
                        company: "DataFlow Systems",
                        location: "Abuja",
                        type: "Full Time",
                        description: "Experienced Backend Developer to build scalable server-side applications.",
                        requirements: ["Node.js", "Python", "MongoDB", "API Development"],
                        salary: "₦180,000 - ₦300,000",
                        datePosted: "2024-01-12",
                        applicationDeadline: "2024-02-12"
                    },
                    {
                        id: 4,
                        title: "Data Analyst",
                        company: "Analytics Hub",
                        location: "Port Harcourt",
                        type: "Full Time",
                        description: "Data Analyst to interpret complex data and provide business insights.",
                        requirements: ["Excel", "SQL", "Python", "Power BI"],
                        salary: "₦100,000 - ₦180,000",
                        datePosted: "2024-01-08",
                        applicationDeadline: "2024-02-08"
                    },
                    {
                        id: 5,
                        title: "Mobile App Developer",
                        company: "MobileTech Solutions",
                        location: "Remote",
                        type: "Contract",
                        description: "Mobile App Developer for iOS and Android applications.",
                        requirements: ["React Native", "Flutter", "iOS", "Android"],
                        salary: "₦200,000 - ₦350,000",
                        datePosted: "2024-01-20",
                        applicationDeadline: "2024-02-20"
                    }
                ],
                applications: [],
                savedJobs: [],
                jobAlerts: [],
                settings: {
                    lastUserId: 0,
                    lastJobId: 5,
                    lastApplicationId: 0
                }
            };
            localStorage.setItem(this.dbName, JSON.stringify(initialDB));
        }
    }

    // Get database
    getDatabase() {
        return JSON.parse(localStorage.getItem(this.dbName));
    }

    // Save database
    saveDatabase(db) {
        localStorage.setItem(this.dbName, JSON.stringify(db));
    }

    // User Management
    createUser(userData) {
        const db = this.getDatabase();
        const newUser = {
            id: ++db.settings.lastUserId,
            ...userData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        db.users.push(newUser);
        this.saveDatabase(db);
        return newUser;
    }

    getUserByEmail(email) {
        const db = this.getDatabase();
        return db.users.find(user => user.email === email);
    }

    getUserById(id) {
        const db = this.getDatabase();
        return db.users.find(user => user.id === id);
    }

    updateUser(userId, updateData) {
        const db = this.getDatabase();
        const userIndex = db.users.findIndex(user => user.id === userId);
        if (userIndex !== -1) {
            db.users[userIndex] = {
                ...db.users[userIndex],
                ...updateData,
                updatedAt: new Date().toISOString()
            };
            this.saveDatabase(db);
            return db.users[userIndex];
        }
        return null;
    }

    // Job Management
    getAllJobs() {
        const db = this.getDatabase();
        return db.jobs;
    }

    getJobById(id) {
        const db = this.getDatabase();
        return db.jobs.find(job => job.id === id);
    }

    searchJobs(query) {
        const db = this.getDatabase();
        const searchTerm = query.toLowerCase();
        return db.jobs.filter(job => 
            job.title.toLowerCase().includes(searchTerm) ||
            job.company.toLowerCase().includes(searchTerm) ||
            job.location.toLowerCase().includes(searchTerm) ||
            job.description.toLowerCase().includes(searchTerm)
        );
    }

    // Application Management
    createApplication(applicationData) {
        const db = this.getDatabase();
        const newApplication = {
            id: ++db.settings.lastApplicationId,
            ...applicationData,
            status: 'pending',
            appliedAt: new Date().toISOString()
        };
        db.applications.push(newApplication);
        this.saveDatabase(db);
        return newApplication;
    }

    getUserApplications(userId) {
        const db = this.getDatabase();
        return db.applications.filter(app => app.userId === userId);
    }

    // Saved Jobs Management
    saveJob(userId, jobId) {
        const db = this.getDatabase();
        const existingSave = db.savedJobs.find(save => 
            save.userId === userId && save.jobId === jobId
        );
        
        if (!existingSave) {
            db.savedJobs.push({
                userId: userId,
                jobId: jobId,
                savedAt: new Date().toISOString()
            });
            this.saveDatabase(db);
            return true;
        }
        return false;
    }

    unsaveJob(userId, jobId) {
        const db = this.getDatabase();
        db.savedJobs = db.savedJobs.filter(save => 
            !(save.userId === userId && save.jobId === jobId)
        );
        this.saveDatabase(db);
    }

    getUserSavedJobs(userId) {
        const db = this.getDatabase();
        const savedJobIds = db.savedJobs
            .filter(save => save.userId === userId)
            .map(save => save.jobId);
        
        return db.jobs.filter(job => savedJobIds.includes(job.id));
    }

    // Job Alerts Management
    createJobAlert(userId, alertData) {
        const db = this.getDatabase();
        const newAlert = {
            id: Date.now(),
            userId: userId,
            ...alertData,
            createdAt: new Date().toISOString(),
            isActive: true
        };
        db.jobAlerts.push(newAlert);
        this.saveDatabase(db);
        return newAlert;
    }

    getUserJobAlerts(userId) {
        const db = this.getDatabase();
        return db.jobAlerts.filter(alert => alert.userId === userId);
    }

    // Statistics
    getUserStats(userId) {
        const db = this.getDatabase();
        const applications = db.applications.filter(app => app.userId === userId);
        const savedJobs = db.savedJobs.filter(save => save.userId === userId);
        
        return {
            totalApplications: applications.length,
            pendingApplications: applications.filter(app => app.status === 'pending').length,
            acceptedApplications: applications.filter(app => app.status === 'accepted').length,
            rejectedApplications: applications.filter(app => app.status === 'rejected').length,
            savedJobsCount: savedJobs.length,
            profileCompletionPercentage: this.calculateProfileCompletion(userId)
        };
    }

    calculateProfileCompletion(userId) {
        const user = this.getUserById(userId);
        if (!user) return 0;
        
        const profileFields = [
            'fullname', 'email', 'phone', 'gender', 'dob', 
            'matricno', 'course', 'level', 'faculty'
        ];
        
        let filledFields = 0;
        profileFields.forEach(field => {
            if (user[field] && user[field].toString().trim() !== '') {
                filledFields++;
            }
        });
        
        return Math.round((filledFields / profileFields.length) * 100);
    }

    // Export/Import functionality
    exportDatabase() {
        return this.getDatabase();
    }

    importDatabase(dbData) {
        localStorage.setItem(this.dbName, JSON.stringify(dbData));
    }

    // Clear database (for testing purposes)
    clearDatabase() {
        localStorage.removeItem(this.dbName);
        this.initializeDatabase();
    }
}

// Initialize global database instance
window.jobBoardDB = new JobBoardDatabase();
