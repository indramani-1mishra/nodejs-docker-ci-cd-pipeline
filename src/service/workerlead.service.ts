import workerRepo from '../repo/workerlead.repo.js'
import type { workerleaddata } from '../repo/workerlead.repo.js'
class workerService1 {
    private workerrepo:workerRepo;
    constructor (workerrepo:workerRepo){
        this.workerrepo=workerrepo;
    }

    async createworker (data:workerleaddata){
        const response = await this.workerrepo.createLead(data);
        return response;
    }

    async getworker (){
        const response = await this.workerrepo.getLead()
        return response;
    }

    async updateWorker (_id:string,data:Partial<workerleaddata>){
        const response = await this.workerrepo.updatelead(_id,data);
        return response;
    }
    async deleteWorker (_id:string){
        const response = await this.workerrepo.DeleteWorkerLead(_id);
        return response;
    }
     

}

export default workerService1;
