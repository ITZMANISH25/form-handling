import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import { Field, Formik, Form, ErrorMessage } from 'formik'
import *as yup from "yup"
import Loader from './component/loader';
import { toast, ToastContainer } from 'react-toastify'

function App() {
  const cl = "border border-gray-300 w-full my-2 h-10 rounded pl-4"

  return (
    <>
      <div className='bg-[gray] w-full h-[100vh] flex justify-center items-center'>
        <div className='bg-white w-[500px] p-10 rounded '>
          <ToastContainer></ToastContainer>
          <Formik initialValues={{
            name: "",
            email: "",
            phone: "",
            message: ""
          }}
            validationSchema={yup.object({
              name: yup.string().required(),
              email: yup.string().email().required(),
              phone: yup.string().required(),
              message: yup.string().required(),
            })}
            onSubmit={async(values, {  setSubmitting, resetForm }) => {
              setSubmitting(true);
              try {
                await fetch("https://munnapassword.pythonanywhere.com/contact/",
                  {
                    headers: {
                      "content-type": "application/json"
                    },
                    method: "POST",
                    body: JSON.stringify(values),
                  }
                )
                toast.success("Submitted Sucessfully");
                resetForm();
              }  
              catch (error) {
                console.log(error);
                toast.error("Error");
              }
              finally {
                setSubmitting(false);
              }
            }}>
            {({ isSubmitting }) => (
              <Form>
                <div>
                  <Field name="name" className={cl} placeholder="Enter your name" />
                  <div className='text-red-600 text-sm'>
                    <ErrorMessage name="name" />
                  </div>
                </div>
                <div>
                  <Field name="email" className={cl} placeholder="Enter your email" />
                  <br />
                  <div className='text-red-600 text-sm'>
                    <ErrorMessage name="email" />
                  </div>
                </div>
                <div>
                  <Field name="phone" className={cl} placeholder="Enter your phone" />
                  <div className='text-red-600 text-sm'>
                    <ErrorMessage name="phone" />
                  </div>
                </div>
                <div>
                  <Field name="message" className={cl} placeholder="Enter your message" />
                  <div className='text-red-600 text-sm'>
                    <ErrorMessage name="message" />
                  </div>
                </div>
                <button
                  className='text-white w-full flex justify-center py-2 px-4 rounded mt-2'
                  style={{
                    background: "linear-gradient(to right, rgb(238,119, 36),rgb(216, 54, 58), rgb(221, 54, 46))"
                  }}>{isSubmitting ? <Loader /> : "submit"}</button>
              </Form>

            )}

          </Formik>
        </div>
      </div>
    </>
  )
}

export default App
