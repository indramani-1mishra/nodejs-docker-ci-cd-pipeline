import workerRepo from '../repo/workerlead.repo.js';
class workerService1 {
    workerrepo;
    constructor(workerrepo) {
        this.workerrepo = workerrepo;
    }
    async createworker(data) {
        const response = await this.workerrepo.createLead(data);
        return response;
    }
    async getworker() {
        const response = await this.workerrepo.getLead();
        return response;
    }
    async updateWorker(_id, data) {
        const response = await this.workerrepo.updatelead(_id, data);
        return response;
    }
    async deleteWorker(_id) {
        const response = await this.workerrepo.DeleteWorkerLead(_id);
        return response;
    }
}
export default workerService1;
//# sourceMappingURL=workerlead.service.js.map