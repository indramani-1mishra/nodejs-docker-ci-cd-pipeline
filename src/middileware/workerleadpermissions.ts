interface users {
    userid: string;
    role: string;
    name: string;
    status: string;
}

interface workerlead {
    name: string;
    phone: string;
    status: string;
    assignedStaffId: string | null;
    assignedHrId: string | null;
    assignedJrStaffId: string | null;
}
const workerleaddata: workerlead[] = [
    {
        name: "Rohit Sharma",
        phone: "9000000001",
        status: "APPLIED",
        assignedStaffId: "A002",
        assignedHrId: null,
        assignedJrStaffId: null
    },
    {
        name: "Ankit Kumar",
        phone: "9000000002",
        status: "jrLabel",
        assignedStaffId: "A002",
        assignedHrId: null,
        assignedJrStaffId: "A003"
    },
    {
        name: "Priya Singh",
        phone: "9000000003",
        status: "stafflabel",
        assignedStaffId: "A002",
        assignedHrId: null,
        assignedJrStaffId: null
    },
    {
        name: "Neha Verma",
        phone: "9000000004",
        status: "READY_TO_WORK",
        assignedStaffId: "A002",
        assignedHrId: "A004",
        assignedJrStaffId: null
    },
    {
        name: "Vikas Mishra",
        phone: "9000000005",
        status: "verified",
        assignedStaffId: "A002",
        assignedHrId: "A004",
        assignedJrStaffId: null
    }
];

const admins: users[] = [
    {
        userid: "A001",
        role: "admin",
        name: "Rahul",
        status: "ACTIVE"
    },
    {
        userid: "A002",
        role: "staff",
        name: "Amit",
        status: "ACTIVE"
    },
    {
        userid: "A003",
        role: "jrstaff",
        name: "Priya",
        status: "INACTIVE"
    },
    {
        userid: "A004",
        role: "hr",
        name: "Neha",
        status: "ACTIVE"
    }
];

const findUsers =(id:string,usersarray:users[]):users|null=>{
   const user = usersarray.find(data => data.userid === id );
     if(!id){
       console.log(`please provide a valid id `);
       return null;
     }
    if(typeof(user)!=="undefined"){
       return user;
    }
    else{
        console.log(`user not found this id `);
        return null;
    }
   
}
const finduser:users|null = findUsers("A003",admins);
//console.log(finduser);


interface showrolebyuser {
    role: string;
    status: string[];
}


const rolePermissions: showrolebyuser[] = [
    {
        role: "hr",
        status: [
            "READY_TO_WORK",
            "verified",
            "NOT_RELEVANT",
            "SCHEDULED"
        ]
    },
    {
        role: "staff",
        status: [
            "APPLIED",
            "call_attempt",   
            "stafflabel",
            "NOT_RELEVANT",
            "SCHEDULED"
        ]
    },
    {
        role: "jrstaff",
        status: [
            "jrLabel",
            "call_attempt",
             "SCHEDULED",
             "NOT_RELEVANT",
        ]
    }
];
const  findLeadByusersidAndStatus  = (userid:string,status:string[]|undefined,role:string)=>{
  console.log(role);
      
      if(!userid){
        console.log(`please provide a valid id `);
       return null;
      }
      if(status?.length===0 && role!=="admin"){
      console.log('array should not be empty');
       return null;
      }
     const typehr =
    role === "hr"
        ? "assignedHrId"
        : role === "staff"
        ? "assignedStaffId"
        : "assignedJrStaffId";
      console.log(typehr);
     if(role==="admin"){
       console.log('worker lead data ...');
       console.log(workerleaddata);
         return {data:workerleaddata,count:workerleaddata.length};
     }else{
      const workerlead = workerleaddata.filter((data) => {
    return (
        data[typehr] === userid &&
        status?.indexOf(data.status) !== -1
    );
      })

    return workerlead;

     
       
     }
       
}

const findUserPermisson =((role:string):showrolebyuser|null=>{
    if(!role){
        console.log(`please provide the role for get permission`)
        return null
    }
    const permission:showrolebyuser|undefined = rolePermissions.find(data => data.role===role
    )
    if(typeof(permission) !=="undefined" ){
        return permission;
    }else{
        return null; 
    }

})


const validateShowPermissonOfWorkerLead =(userid:string)=>{
    // first find  user   by thier id 
  console.log("processing....");
  const finduser:users|null = findUsers(userid,admins);
   if(typeof(finduser?.role)==="undefined"){
      return null;
   }
  console.log("user find ....");
  console.log(finduser);
  const finduserpermission =findUserPermisson(finduser.role);
  if(typeof(finduserpermission?.status)==="undefined" && finduser.role !=="admin"){
      return null;
   }
  console.log(finduserpermission?.status);
  const finduserlead = findLeadByusersidAndStatus(userid,finduserpermission?.status,finduser.role)
  console.log(finduserlead);
   
}



const validateShowPermissonOfWorkerLead1 =(userid:string)=>{
    // first find  user   by thier id 
  console.log("processing....");
  const finduser:users|null = findUsers(userid,admins);
   if(typeof(finduser?.role)==="undefined"){
      return null;
   }
  console.log("user find ....");
  console.log(finduser);
  const finduserpermission =findUserPermisson(finduser.role);
  if(typeof(finduserpermission?.status)==="undefined" && finduser.role !=="admin"){
      return null;
   }
  console.log(finduserpermission?.status);
  const finduserlead = findLeadByusersidAndStatus(userid,finduserpermission?.status,finduser.role)
  console.log(finduserlead);
   
}
validateShowPermissonOfWorkerLead('A002');

