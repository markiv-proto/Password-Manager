import { useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);

  const copyText = (text) => {
    toast.success("Text is copied", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      // transition: Flip,
    });
    navigator.clipboard.writeText(text);
  };

  const savePassword = async () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

      // If any such id exists in db, delete it
      await fetch("http://localhost:3000", {
        method: "DELETE", headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: form.id })
      })


      setpasswordArray([...passwordArray, { ...form, id: uuidv4() }]);
      await fetch("http://localhost:3000", {
        method: "POST", headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ ...form, id: uuidv4() })
      })
      // localStorage.setItem("password", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]));
      // console.log(...passwordArray, form);
      setform({ site: "", username: "", password: "" })
      toast.success('Password Saved!', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    }
    else {
      toast.error('Input cannot be empty!', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    }
  };

  const deletePassword = async (id) => {
    console.log("Deleting with id: ", id);
    let confirm = window.confirm("Confirm to delete")
    if (confirm) {
      setpasswordArray(passwordArray.filter(item => item.id !== id));

      let res = await fetch("http://localhost:3000", {
        method: "DELETE", headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id })
      })

      // localStorage.setItem("password", JSON.stringify(passwordArray.filter(item => item.id !== id)));
      toast.success('Password Deleted!', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored"
      });
    }
  };

  const editPassword = (id) => {

    console.log("Editing password with id: ", id);
    setform({...passwordArray.filter(i => i.id === id)[0], id: id})
    setpasswordArray(passwordArray.filter(item => item.id !== id));
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/")
    let passwords = await req.json()
    console.log(passwords)
    setpasswordArray(passwords);
  }

  useEffect(() => {
    getPasswords()
  }, []);

  const showPassword = () => {
    if (ref.current.src.includes("eye-slash.svg")) {
      ref.current.src = "eye.svg";
      passwordRef.current.type = "password";
    } else {
      ref.current.src = "eye-slash.svg";
      passwordRef.current.type = "text";
    }
  };
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar
        newestOnTop
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      <div className="mycontainer ">
        <h1 className="text-4xl text-center font-bold">
          <span className="text-green-500">&lt;</span>
          <span>Pass</span>
          <span className="text-green-500">OP/</span>
          <span className="text-green-500">&gt;</span>
        </h1>
        <p className="text-green-900 text-lg text-center">
          Your Own Password Manager
        </p>

        <div className="flex flex-col p-4 text-black gap-4 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter Website URL"
            className="rounded-full border border-green-500 w-full p-4 py-1"
            type="text"
            name="site"
            id=""
          />

          <div className="flex flex-col md:flex-row w-full justify-between gap-4 md:gap-10 ">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-500 w-full p-4 py-1"
              type="text"
              name="username"
            />

            <div className="relative w-full ">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-500 p-4 py-1 w-full"
                type="password"
                name="password"
              />
              <span
                className="absolute inset-y-0 cursor-pointer flex items-center right-1 "
                onClick={showPassword}>
                <img
                  ref={ref}
                  className="m-1"
                  width={25}
                  src="/eye.svg"
                  alt="eye"
                />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="flex bg-green-400 hover:bg-green-300 justify-center gap-2 items-center w-fit rounded-full px-5 py-2 border border-green-900">
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"></lord-icon>
            Save Password
          </button>
        </div>

        <div className="passwords w-full">
          <h2 className="font-bold py-4 text-2xl">Your Passwords</h2>
          {passwordArray.length === 0 && <div>No passwords to show</div>}
          {passwordArray.length != 0 && (
            <>
              {/* Desktop view */}
              <div className="hidden md:block min-w-full overflow-x-auto rounded-md">
                <table className="table-auto sm:w-full rounded-md">
                  <thead className="bg-green-800 text-white">
                    <tr>
                      <th className="py-2">Site</th>
                      <th className="py-2">Username</th>
                      <th className="py-2">Password</th>
                      <th className="py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-green-100">
                    {passwordArray.map((item, index) => {
                      return (
                        <tr key={index}>
                          <td className="py-2 border border-white text-center w-32">
                            <div className="flex justify-between items-center px-3">
                              <div>
                                <a href={item.site} target="_blank">
                                  {item.site}
                                </a>
                              </div>
                              <div
                                className="copyicon  "
                                onClick={() => {
                                  copyText(item.site);
                                }}>
                                <FontAwesomeIcon
                                  icon={faCopy}
                                  className="icon-hover"
                                />
                              </div>
                            </div>
                          </td>
                          <td className="py-2 border border-white text-center w-32">
                            <div className="copyicon flex justify-between items-center px-3 ">
                              <div>
                                {item.username}
                              </div>
                              <div onClick={() => { copyText(item.username); }}>
                                <FontAwesomeIcon icon={faCopy} className="icon-hover" />
                              </div>
                            </div>
                          </td>
                          <td className="py-2 border border-white text-center w-32">
                            <div className="copyicon flex justify-between items-center px-3">
                              <div>
                                {"*".repeat(item.password.length)}
                              </div>
                              <div onClick={() => { copyText(item.password); }}>
                                <FontAwesomeIcon icon={faCopy} className="icon-hover" />
                              </div>
                            </div>
                          </td>
                          <td className="py-2 border border-white text-center w-32">
                            <div className="copyicon flex justify-center items-center gap-5 ">
                              <button onClick={() => { deletePassword(item.id) }} className=" border border-green-500 bg-green-500 rounded-xl w-10 py-1  action-hover">
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                              <button onClick={() => { editPassword(item.id) }} className=" border border-green-500 bg-green-500 rounded-xl w-10 py-1  action-hover">
                                <FontAwesomeIcon icon={faPenToSquare} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>


              {/* Mobile view */}
              <div className="md:hidden">
                {passwordArray.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg shadow-md p-4 border border-green-200 hover:shadow-lg transition-shadow mb-2"
                  >
                    {/* Content with labels */}
                    <div>
                      <div>
                        <span className="text-xs font-semibold text-green-700 block">
                          Site:
                        </span>
                        <div className="flex items-center justify-between ">
                          <a
                            href={item.site}
                            target="_blank"
                            className="truncate max-w-[80%] text-sm hover:underline"
                          >
                            {item.site}
                          </a>
                          <button
                            onClick={() => copyText(item.site)}
                            className="p-1 hover:bg-green-100 rounded-full transition-colors"
                            title="Copy site"
                          >
                            <FontAwesomeIcon icon={faCopy} className="icon-hover text-gray-500" />
                          </button>
                        </div>
                      </div>

                      {/* Username */}
                      <div>
                        <span className="text-xs font-semibold text-green-700 block ">
                          Username:
                        </span>
                        <div className="flex items-center justify-between">
                          <span className="truncate max-w-[80%] text-sm">
                            {item.username}
                          </span>
                          <button
                            onClick={() => copyText(item.username)}
                            className="p-1 hover:bg-green-100 rounded-full transition-colors"
                            title="Copy username"
                          >
                            <FontAwesomeIcon icon={faCopy} className="icon-hover text-gray-500" />
                          </button>
                        </div>
                      </div>

                      {/* Password */}
                      <div>
                        <span className="text-xs font-semibold text-green-700 block">
                          Password:
                        </span>
                        <div className="flex items-center justify-between">
                          <span className="truncate max-w-[80%] text-sm">
                            {item.password}
                          </span>
                          <button
                            onClick={() => copyText(item.password)}
                            className="p-1 hover:bg-green-100 rounded-full transition-colors"
                            title="Copy password"
                          >
                            <FontAwesomeIcon icon={faCopy} className="icon-hover text-gray-500" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Actions - bottom right */}
                    <div className="flex justify-end gap-2 pt-2 border-t border-green-100">
                      <button
                        onClick={() => deletePassword(item.id)}
                        className="border border-green-500 bg-green-500 hover:bg-green-600 text-white rounded-xl w-10 h-10 flex items-center justify-center transition-all action-hover"
                        title="Delete"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                      <button
                        onClick={() => editPassword(item.id)}
                        className="border border-green-500 bg-green-500 hover:bg-green-600 text-white rounded-xl w-10 h-10 flex items-center justify-center transition-all action-hover"
                        title="Edit"
                      >
                        <FontAwesomeIcon icon={faPenToSquare} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
