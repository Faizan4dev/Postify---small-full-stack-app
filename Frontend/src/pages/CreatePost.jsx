
import axios from "axios";
import {Navigate, useNavigate} from 'react-router-dom'

const CreatePost = () => {

  const navigate = useNavigate();

  const onhandleSubmit = async (e) =>{
    e.preventDefault();
    const formData = new FormData(e.target) //browser's built in FormData method : it collects all data from form according to each name attribute
    
    axios.post("http://localhost:3000/create-post" , formData)
      .then((res)=>{
      // console.log(res)
        navigate("/")
    }).catch((err)=>{
      console.log(err)
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <section className="w-full max-w-lg rounded-xl bg-white p-8 shadow-lg">

        <h1 className="mb-6 text-2xl font-bold text-slate-800">
          Create Post
        </h1>

        <form onSubmit={onhandleSubmit} className="flex flex-col gap-5" >

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Upload Image
            </label>

            <input
              type="file"
              name="image"
              accept="image/*"
              className="block w-full cursor-pointer rounded-lg border border-slate-300 text-sm text-slate-600
              file:mr-4 file:cursor-pointer file:border-0 file:bg-blue-600
              file:px-4 file:py-3 file:font-medium file:text-white
              hover:file:bg-blue-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Caption
            </label>

            <input
              type="text"
              name="caption"
              placeholder="What's on your mind?"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3
              text-slate-800 outline-none transition
              focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-3
            font-semibold text-white transition hover:bg-blue-700
            active:scale-[0.98]"
          >
            Create Post
          </button>
          

        </form>
      </section>
    </div>
  );
};

export default CreatePost;
