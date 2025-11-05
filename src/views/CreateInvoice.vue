<script setup>
import { onMounted ,reactive,ref, watch} from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';
const router=useRouter()
const products=ref([])
const customers=ref([])
const loading=ref(false)
const error=ref(null)


async function getAllProducts(){
    error.value=null
    try{
        loading.value=true
        const response =await axios.get('http://localhost:8000/products/all')
        products.value=response.data


    }catch(error){
        console.log(error.response.data)
        error.value='you have an error'
        
    }finally{
        loading.value=false
        
    }
}
async function getCustomers(){
    error.value=null
    try{
        loading.value=true
        const response =await axios.get('http://localhost:8000/customers/all')
        customers.value=response.data


    }catch(error){
        console.log(error.response.data)
        error.value='you have an error'
        
    }finally{
        loading.value=false
        
    }
}
onMounted(async()=>{
    getAllProducts()
    getCustomers()
 //setInterval( getAllProducts,5000)
})

const formInvoice=reactive({
    due_date:'',
    reference:'',
    discount:0,
    subtotal:0,
    customer:0,
    term_and_condition:''
})

async function createInvoice(){
    try{
        const customer=customers.value.find(c=>c.id===formInvoice.customer)
        const firstname=customer.firstname
        const response=await axios.post(
            `http://localhost:8000/invoices/new?firstname=${firstname}`,
            {
                due_date:formInvoice.due_date,
                reference:formInvoice.reference,
                discount:formInvoice.discount,
                customer:formInvoice.customer,
                subtotal:formInvoice.subtotal,
                term_and_condition:formInvoice.term_and_condition
            },
            {
                headers:{
                    'Content-Type': 'application/json'
                }
            }
        )
        router.push('/')
    }catch(error){

    }finally{

    }
}
</script>
<template>
    <div class="invoice-form-container">
        <h2>create invoice </h2>
        <form @submit.prevent="createInvoice">
            <div class="form-group">
                <label for="due-date">Due Date</label>
                <input type="datetime-local" v-model="formInvoice.due_date"/>
            </div>
            <div class="form-group">
                 <label for="discount">Discount</label>
                <input type="number" v-model="formInvoice.discount"/>
            </div>
            <div class="form-group">
                <label for="customer">Customer</label>
                <select v-model="formInvoice.customer">
                    <option disabled>select a customer</option>
                    <option v-for="customer in customers" :key="customer.id" :value="customer.id">{{ customer.firstname }} {{ customer.lastname }}</option>
                </select>
            </div>
            <div class="form-group">
                <label for="term_and_condition">Terms & Conditions</label>
                <textarea v-model="formInvoice.term_and_condition">

                </textarea>
            </div>
            <div class="form-group">
                <label for="reference">Reference</label>
                <input type="text" v-model="formInvoice.reference" placeholder="enter the reference"/>
            </div>
            <button type="submit">create invoice</button>
        </form>
    </div>
</template>
<style scoped>
.invoice-form-container {
    display: flex;
    max-width: 680px;
    flex-direction: column;
    font-family: Arial, Helvetica, sans-serif;
    border-radius: 10px;
    margin: 2rem auto;
    padding:20px;
    background-color: white;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
h2 {
    text-align: center;
    margin-bottom: 18px;
}
.form-group {
    display: flex;
    flex-direction: column;
    margin-bottom: 16px;
}
label {
    font-weight: 400;
    color:gray;
    margin-bottom:8px;
}
input,select,textarea {
    padding:8px;
    border-width: 1px;
    border-color: black;
    border-style: solid;
    border-radius: 4px;
}
button {
  padding: 0.75rem;
  background-color: #0055cc;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}
button:hover {
    background-color: brown;
}
</style>