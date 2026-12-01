import CreateShop from "../../components/form/CreateShop";
import Button from "../../components/ui/Button";
import NavBar from "../../components/layout/NavBar";
import { Link } from "react-router-dom";
import Caption from "../../components/ui/Caption";
import Footer from "../../components/ui/Footer";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateShopPage(){
    const formRef = useRef()
    const navigate = useNavigate()

    // Set component state
    const [shopdata, Setshopdata] = useState({
        shop_name: "",
        shop_email:"",
        shop_description: "",
        shop_phonenumber: ""
    })

    // Set error component state
    const [error, setError] = useState({
        name_error: "",
        email_error: "",
        description_error: "",
        phonenumber_error: ""
    })



    // uodate's the shopdata state
    const handleShopChange = (e) => {
        const {name, value} = e.target

        Setshopdata(prev => ({
        ...prev,
        [name]:value
        }))
    }

    const validateField = (name, value) => {
        let message = ""

        if(name === 'shop_name'){
            if(!value.trim()){
                message = 'shop name is required'
            }else if(value.trim().length > 50){
                message = 'shop name must be at most 50 characters'
            }
        }

        if (name === "shop_email") {
            if (!value.trim()) {
                message = "shop email is required"
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
                message = "please enter a valid email address"
            }
        }

        if (name === "shop_description") {
            if (!value.trim()) {
                message = "shop description can't be empty"
            } else if (value.length > 500) {
                message =  "shop description must be a maximum of 500 characters"
            }
        }

        if (name === "shop_phonenumber") {
            if (!value.trim()) {
                message = "phone number is required"
            } else if (value.trim().length < 11) {
                message = "phone number is not valid"
            }
}

        return message
    }

    const handleBlur = (e) => {
    const { name, value } = e.target

    const message = validateField(name, value)

    setError(prev => ({
        ...prev,
        [`${name.replace("shop_", "")}_error`]: message
        }))
    }

    // Handle form inputs and return message object
    // containing errors based on conditional evalutation 
    const validateShopData = (data) => {
        // initailize a message object
        const errors = {}

        // get the passed object name properties,
        // loops over each property 
        Object.keys(data).forEach(name =>{  // an iterable representing each item in the object
            // initialize a message variable, 
            const message = validateField(name, data[name]) 

            if(message){
                const errorKey = {
                shop_name: "name_error",
                shop_email: "email_error",
                shop_description: "description_error",
                shop_phonenumber: "phonenumber_error"
            }[name]

            errors[errorKey] = message
            }
        })

        return errors
    }


    const handleCreateShop = (event) => {
        event.preventDefault()

        const validationErrors = validateShopData(shopdata)
        
        setError(validationErrors)
    
        // navigate('/')
        
        if(Object.keys(validationErrors).length > 0){
            console.log('form not submitted')
            return
        }




    }

    return(
        <div className="">
            <NavBar className={"max-w-full w-full flex gap-10 h-14 px-5 border-b border-line items-center justify-center"}>
                
                    <Link to={'/'} className="max-h-tap underline font-bold"
                    >Back</Link>
                    <h2 className="text-[1rem] font-bold mx-auto">Create your shop</h2>
                
            </NavBar>

            <main className="flex flex-col gap-10">
                <CreateShop className={"space-y-5 py-5 px-5"} onEvent={handleCreateShop} ref={formRef}>
                        <div className="flex flex-col">

                            <label htmlFor="shop_name" 
                            className="font-bold" 
                            >
                                Shop name
                            </label>

                            <input type="text" 
                            id="shop_name" 
                            name="shop_name"  
                            placeholder="Ada's Thirft Corner" 
                            className={error?.name_error ?
                                'focus-visible:outline-danger outline-danger outline-2  outline-offset-2 border  p-4 rounded-control w-full':
                                'border border-line p-4 rounded-control w-full'}
                            value={shopdata.shop_name}
                            onChange={handleShopChange}
                            onBlur={handleBlur}
                            // required
                            />
                            {/*error message is shown based on boolean state as well as the style implementation  */}
                            {error?.name_error && (<p className={`${error.name_error && "error"}`}>{error.name_error}</p>)}
                        </div>

                        <div className="flex flex-col">

                            <label htmlFor="shop_email" 
                            className="font-bold" 
                            >
                                Shop email
                            </label>

                            <input type="email" 
                            id="shop_email" 
                            name="shop_email"  
                            placeholder="Enter Email" 
                            className={error?.email_error ? 
                                "focus-visible:outline-danger outline-danger outline-2  outline-offset-2 border  p-4 rounded-control w-full" 
                                : "border border-line p-4 rounded-control w-full" }
                            value={shopdata.shop_email} 
                            onChange={handleShopChange}
                            onBlur={handleBlur}
                            required
    
                            />
                             {/*error message is shown based on boolean state as well as the style implementation  */}
                            {error?.email_error && (<p className={`${error.email_error && "error"}`}>{error.email_error}</p>)}
                        </div>

                        <div>
                            <label 
                            htmlFor="shop_description" 
                            className="font-bold">
                                Shop description
                            </label>
                            <textarea 
                            name="shop_description" 
                            id="shop_description" 
                            placeholder="What do you sell?" 
                            className={error?.description_error ? 
                                "focus-visible:outline-danger outline-danger outline-2  outline-offset-2 border  p-4 rounded-control w-full" 
                                : "border border-line p-4 rounded-control w-full" }
                            value={shopdata.shop_description} 
                            onChange={handleShopChange}
                            onBlur={handleBlur}
                            required
    
                            ></textarea>
                            
                            {error?.description_error && (<p className={`${error.description_error && "error"}`}>{error.description_error}</p>)}
                        </div>

                        <div>
                            <label htmlFor="shop_phonenumber" className="font-bold">
                                WhatsApp number
                            </label>
                            <input type="text" 
                            id="shop_phonenumber" 
                            name="shop_phonenumber"  
                            placeholder="0801 234 5678" 
                            className={ error?.phonenumber_error ?
                                "focus-visible:outline-danger outline-danger outline-2  outline-offset-2 border  p-4 rounded-control w-full" 
                                : "border border-line p-4 rounded-control w-full" }
                            value={shopdata.shop_phonenumber} 
                            onChange={(e) => handleShopChange(e)}
    
                            />
                            <Caption text={"Buyers will message this number."}/>
                             {/*error message is shown based on boolean state as well as the style implementation  */}
                            {error?.phonenumber_error && (<p className={`${error.phonenumber_error && "error"}`}>{error.phonenumber_error}</p>)}
                        </div>
                </CreateShop>
            </main>

            <Footer>
                
                <div className=" border-t border-line p-5 h-14">
                    <Button label={'Create Shop'} className={'btn min-h-control w-full'} onEvent={() => {formRef.current.requestSubmit()}}/>
                </div>

            </Footer>
        </div>
    )
}