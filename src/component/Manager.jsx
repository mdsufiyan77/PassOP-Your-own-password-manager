import React, { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef();
    const passwordRef = useRef();
    const [form, setform] = useState({ site: "", username: "", password: "" });
    const [passwordArry, setpasswordArry] = useState([]);

    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setpasswordArry(JSON.parse(passwords));
        } else {
            setpasswordArry([]);
        }
    }, []);

    const copyText = (text) => {
        toast('copy to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {
        passwordRef.current.type = "password"
        if (ref.current.src.includes("icon/hide3.png")) {
            ref.current.src = "icon/eye.png";
            passwordRef.current.type = "password"

        } else {
            ref.current.src = "icon/hide3.png";
            passwordRef.current.type = "text"

        }
    };

    const savePassword = () => {
        if (form.site === "" || form.username === "" || form.password === "") {
            toast.error('Please fill all the fields', {
                position: "top-right",
            });
            return;
        }
        setpasswordArry([...passwordArry, { ...form, id: uuidv4() }]);
        localStorage.setItem("passwords", JSON.stringify([...passwordArry, { ...form, id: uuidv4() }]));
        // console.log([...passwordArry, form]);
        setform({ site: "", username: "", password: "" })

        toast('Password saved!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
    };
    const editPassword = (id) => {

        // console.log("edit", id)
        setform(passwordArry.find(i => i.id === id));
        setpasswordArry(passwordArry.filter(item => item.id !== id));

    };

    const deletePassword = (id) => {
        // console.log("delete", id)
        let c = confirm("Do you really want to delete this password ?")
        if (c) {

            setpasswordArry(passwordArry.filter(item => item.id !== id));
            localStorage.setItem("passwords", JSON.stringify(passwordArry.filter(item => item.id !== id)));

            toast('Password Deleted!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",

            });
        }

    };

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value });
    };

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}  
            />
            <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
            </div>
            <div className="p-10  md:mycontainer">
                <h1 className='text-4xl font-bold text-center '>
                    <span className='text-green-700'>&lt;</span>
                    <span> PASS</span>
                    <span className='text-green-700'>OP /&gt;</span>
                </h1>
                <p className='text-green-900 text-lg text-center'>Your own password Manager</p>

                <div className="flex flex-col p-4 text-black gap-8 items-center">
                    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full p-4 py-1 w-full border border-green-500' type="text" name="site" id='site' />
                    <div className="flex  flex-col md:flex-row w-full justify-between gap-8 items-center">
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full p-4 py-1 w-full border border-green-500' type="text" name="username" id='username' />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} placeholder='Enter Password' onChange={handleChange} className='rounded-full p-4 py-1 w-full border border-green-500' type="password" name="password" id='password' />
                            <span className='absolute right-5 top-[10px] cursor-pointer' onClick={showPassword}>
                                <img ref={ref} width={20} src="icon/eye.png" alt="" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='flex justify-center items-center rounded-full px-5 py-2 border w-fit bg-green-400 hover:bg-green-300'>
                        Add Password
                    </button>
                </div>
            </div>
            <div className="passwords flex justify-center items-center">
                {/* <h2 className=" text-2xl absolute text- top-[400px] md:top-[370px] left-[200px] font-bold">Your Passwords</h2> */}
                {passwordArry.length === 0 && (
                    <div className='text-center absolute'>No Password to show</div>
                )}

                {passwordArry.lenght != 0 && (
                    <div className="table-container w-full max-w-[1200px] relative bottom-[43px] ">
                        <table className="table-auto w-full text-center  rounded-xl overflow-hidden mb-10">
                            <thead>
                                <tr className="bg-green-700 text-white">
                                    <th className="p-2 ">Website</th>
                                    <th className="p-2 ">Username</th>
                                    <th className="p-2 ">Password</th>
                                    <th className="p-2 ">Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-green-100'>
                                {passwordArry.map((item, index) => (
                                    <tr key={index}>
                                        <td className="p-2 border border-white">
                                            <div className='flex justify-center items-center gap-2'>
                                                <a href={item.site} target='_blank'>{item.site}</a>
                                                <img onClick={() => copyText(item.site)} className='w-4 cursor-pointer copyicon' src="icon/copy.png" alt="" />
                                            </div>
                                        </td>


                                        <td className="p-2 border border-white ">
                                            <div className='flex justify-center items-center gap-2'>
                                                {item.username}
                                                <img onClick={() => copyText(item.username)} className='w-4 cursor-pointer copyicon' src="icon/copy.png" alt="" />
                                            </div>
                                        </td>
                                        <td className="p-2 border border-white ">
                                            <div className='flex justify-center items-center gap-2'>
                                                {item.password}
                                                <img onClick={() => copyText(item.password)} className='w-4 cursor-pointer copyicon' src="icon/copy.png" alt="" />
                                            </div>

                                        </td>
                                        <td className="p-2 border border-white flex justify-around items-center cursor-pointer ">
                                            <span onClick={() => { editPassword(item.id) }}>
                                                <img width={"24px"} src="icon/edit.png" alt="" />
                                            </span>
                                            <span onClick={() => { deletePassword(item.id) }}>
                                                <img width={"24px"} src="icon/delete.png" alt="" />
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
};


export default Manager;
