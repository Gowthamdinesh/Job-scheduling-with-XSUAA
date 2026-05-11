const cds=require('@sap/cds')
const { SELECT } = require('@sap/cds/lib/ql/cds-ql')

module.exports=cds.service.impl(function(){
    const{student}=this.entities 
    console.log(student);
    
    this.on('setmessage',async(req)=>{
        const{ID}=req.data
        console.log(ID); 
        if(!ID){
            req.reject(400,'please enter the ID')
        }
        const msg='message is send successfully'
        const row=await UPDATE(student).set({message:msg}).where({ID:ID})
        if(!row){
            req.reject(400,'message is not updated')
        }
        const data=await SELECT.from(student).where({ID:ID})
        console.log(data);
        return data
    })

    this.on('getmessage',async(req)=>{
        const{ID}=req.data
        if(!ID){
            req.reject(400,'please enter the ID')
        }
        console.log(ID);
        const data=await SELECT.one.from(student).where({ID:ID})
        if(!data){
            req.reject(400,'data not found')
        }
        console.log(data);
        return data.message
    })
})