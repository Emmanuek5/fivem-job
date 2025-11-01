class JobFramework {
    constructor() {
        this.jobs = {};
        this.players = {};
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        this.jobs = Config.Jobs;
        this.initialized = true;
        return this;
    }

    getJob(jobName) {
        return this.jobs[jobName] || null;
    }

    getJobGrade(jobName, grade) {
        const job = this.getJob(jobName);
        if (!job) return null;
        return job.grades[grade] || null;
    }

    getAllJobs() {
        return this.jobs;
    }

    isValidJob(jobName) {
        return this.jobs.hasOwnProperty(jobName);
    }

    isBoss(jobName, grade) {
        const gradeData = this.getJobGrade(jobName, grade);
        return gradeData ? gradeData.isboss : false;
    }

    getJobLabel(jobName) {
        const job = this.getJob(jobName);
        return job ? job.label : "Unknown";
    }

    getGradeLabel(jobName, grade) {
        const gradeData = this.getJobGrade(jobName, grade);
        return gradeData ? gradeData.name : "Unknown";
    }

    getSalary(jobName, grade) {
        const gradeData = this.getJobGrade(jobName, grade);
        return gradeData ? gradeData.salary : 0;
    }
}

const Framework = new JobFramework();
Framework.init();
