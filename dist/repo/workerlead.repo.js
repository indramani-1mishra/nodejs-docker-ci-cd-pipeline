import WorkerLead from '../modal/worerlead.modal.js';
class workerRepo {
    workerlead;
    constructor(workerlead) {
        this.workerlead = workerlead;
    }
    async createLead(data) {
        if (data.name.trim() === "") {
            throw new Error("please enter name ");
        }
        const newdata = await this.workerlead.create(data);
        if (newdata) {
            return data;
        }
    }
    async getLead() {
        const lead = await this.workerlead.find();
        if (!lead || lead.length < 1) {
            throw new Error("no data is persent");
        }
        return lead;
    }
    async updatelead(_id, data) {
        if (!_id) {
            throw new Error("Please provide ID");
        }
        const updateData = await this.workerlead.findByIdAndUpdate(_id, data, { returnDocument: 'after' });
        return updateData;
    }
    async DeleteWorkerLead(_id) {
        if (!_id) {
            throw new Error("Please provide ID");
        }
        return await this.workerlead.findByIdAndDelete(_id);
    }
}
export default workerRepo;
//# sourceMappingURL=workerlead.repo.js.map