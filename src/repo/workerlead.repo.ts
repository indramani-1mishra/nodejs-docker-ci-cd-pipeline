import type { Model } from "mongoose";
import WorkerLead from '../modal/worerlead.modal.js'
import type {IWorkerLead} from '../modal/worerlead.modal.js'
export interface workerleaddata{
    name:string,
    phone:string,   
}

class workerRepo {
   private workerlead:Model<IWorkerLead>; 

   constructor(workerlead:Model<IWorkerLead>){
        this.workerlead=workerlead;
   }
   async createLead(data:workerleaddata){
    if(data.name.trim()===""){
      throw new Error("please enter name ")  
    }
    const newdata = await this.workerlead.create(data);
    if(newdata){
      return data;
    }
     
   }

   async getLead(){
    const lead = await this.workerlead.find();
    if(!lead || lead.length < 1 ){
        throw new Error("no data is persent")
    }
    return lead;
   }

   async updatelead(
  _id: string,
  data: Partial<workerleaddata>
) {
  if (!_id) {
    throw new Error("Please provide ID");
  }

  const updateData = await this.workerlead.findByIdAndUpdate(
    _id,
    data,
    { returnDocument:'after' }
  );

  return updateData;
}
    async DeleteWorkerLead(_id:string){
      if (!_id) {
    throw new Error("Please provide ID");
      }  
     return await this.workerlead.findByIdAndDelete(_id);
    }
}

export default workerRepo;
