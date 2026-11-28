import request from "supertest";
import app from "../app.js";
import { describe,test,it, expect ,jest} from "@jest/globals";

describe('test server ',()=>{
  it('should return 200 status',async()=>{
     const response = await request(app).get("/health");
     
     expect(response.status).toBe(200);
    
    })

  
})



