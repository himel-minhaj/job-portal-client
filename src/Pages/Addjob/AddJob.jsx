import { object } from "motion/react-client";
import React from "react";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const AddJob = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    // console.log(formData.entries());
    const initialData = Object.fromEntries(formData.entries());
    // console.log(initialData);
    const { min, max, currency, ...newJob } = initialData;
    // console.log(newJob);
    newJob.salaryRange = { min, max, currency };
    newJob.requirements = newJob.requirements.split("\n");
    newJob.responsibilities = newJob.responsibilities.split("\n");
    // console.log(newJob);
    fetch("https://job-portal-server-seven-gilt.vercel.app/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJob),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.insertedId) {
          Swal.fire({
            title: "job has been added success",
            icon: "success",
            draggable: true,
          });
          navigate("/MyPostedJobs");
        }
      });
  };
  return (
    <div>
      <h2 className="text-3xl">post a new job</h2>
      <form onSubmit={handleSubmit} className="card-body">
        {/* job title */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">job title</span>
          </label>
          <input
            type="text"
            name="title"
            placeholder="job title"
            className="input input-bordered"
            required
          />
        </div>
        {/* job location */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">job location</span>
          </label>
          <input
            type="text"
            name="location"
            placeholder="job location"
            className="input input-bordered"
            required
          />
        </div>
        {/* job type */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">job type</span>
          </label>
          <select
            defaultValue={"Pick the best Job"}
            className="select select-ghost w-full max-w-xs"
          >
            <option disabled>Pick the best Job</option>
            <option>full time</option>
            <option>part time</option>
            <option>intern</option>
          </select>
        </div>
        {/* job category */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">job category</span>
          </label>
          <select
            defaultValue={"Pick the Job category"}
            className="select select-ghost w-full max-w-xs"
          >
            <option disabled>Pick the Job category</option>
            <option>enginering</option>
            <option>marketing</option>
            <option>finance</option>
            <option>teaching</option>
          </select>
        </div>
        {/* salary range */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 items-end">
          <div className="form-control">
            <label className="label">
              <span className="label-text">salary range</span>
            </label>
            <input
              type="text"
              name="min"
              placeholder="min"
              className="input input-bordered"
              required
            />
          </div>
          <div className="form-control">
            <label className="label">
              {/* <span className="label-text">max</span> */}
            </label>
            <input
              type="text"
              name="max"
              placeholder="max"
              className="input input-bordered"
              required
            />
          </div>
          <div className="form-control">
            <label className="label">
              {/* <span className="label-text">Currency</span> */}
            </label>
            <select
              name="currency"
              defaultValue={"Pick your Currency"}
              className="select select-ghost w-full max-w-xs"
            >
              <option disabled>Pick your Currency</option>
              <option>BDT</option>
              <option>USD</option>
              <option>INR</option>
            </select>
          </div>
        </div>
        {/* job description */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">job description</span>
          </label>
          <textarea
            className="textarea textarea-bordered"
            type="text"
            name="description"
            required
            placeholder="job description"
          ></textarea>
        </div>
        {/* company name */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">company name</span>
          </label>
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            className="input input-bordered"
            required
          />
        </div>
        {/* job requirements */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">job requrement</span>
          </label>

          <textarea
            className="textarea textarea-bordered"
            type="text"
            name="requirements"
            required
            placeholder="job requirements put in a new line"
          ></textarea>
        </div>
        {/* job responsibilities */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">job responsibilities</span>
          </label>

          <textarea
            className="textarea textarea-bordered"
            type="text"
            name="responsibilities"
            required
            placeholder="job responsibilities put in a new line"
          ></textarea>
        </div>
        {/* hr_name  */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">HR name</span>
          </label>
          <input
            type="text"
            name="hr_name"
            placeholder="HR Name"
            className="input input-bordered"
            required
          />
        </div>
        {/* hr_email  */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">HR email</span>
          </label>
          <input
            type="text"
            name="hr_email"
            defaultValue={user?.email}
            placeholder="HR Email"
            className="input input-bordered"
            required
          />
        </div>
        {/*applicationDeadline  */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">applicationDeadline</span>
          </label>
          <input
            type="date"
            name="applicationDeadline"
            placeholder="applicationDeadline"
            className="input input-bordered"
            required
          />
        </div>
        {/* company_logo  */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">company_logo URL</span>
          </label>
          <input
            type="text"
            name="company_logo"
            placeholder="company_logo URL"
            className="input input-bordered"
            required
          />
        </div>

        {/* submit btn */}
        <div className="form-control mt-6">
          <button className="btn btn-primary">Login</button>
        </div>
      </form>
    </div>
  );
};

export default AddJob;
