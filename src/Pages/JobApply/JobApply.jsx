import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const JobApply = () => {
  const { id } = useParams();
  const { user } = useAuth(); //custom hoot AuthContext ar
  // console.log(id, user);
  const navigate = useNavigate();
  const haandleJobApplication = (e) => {
    e.preventDefault();
    const form = e.target;

    const LinkedIn = form.LinkedIn.value;
    const Github = form.Github.value;
    const Resume = form.Resume.value;
    // console.log(LinkedIn, Github, Resume);
    const jobApplication = {
      job_id: id,
      applicant_email: user.email,
      LinkedIn,
      Github,
      Resume,
    };
    console.log(jobApplication);
    fetch("https://job-portal-server-seven-gilt.vercel.app/job-Applications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(jobApplication),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (data.insertedId) {
          Swal.fire({
            title: "insert",
            icon: "success",
            draggable: true,
          });
          navigate("/MyApplycations");
        }
      });
  };
  return (
    <div className="card bg-base-100 w-full  shadow-2xl">
      <h1 className="text-5xl font-bold">Apply job and good luck </h1>
      <form onSubmit={haandleJobApplication} className="card-body">
        <div className="form-control">
          <label className="label">
            <span className="label-text">LinkedIn Url</span>
          </label>
          <input
            type="url"
            name="LinkedIn"
            placeholder="LinkedIn Url"
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Github Url</span>
          </label>
          <input
            type="url"
            name="Github"
            placeholder="Github Url"
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Resume Url</span>
          </label>
          <input
            type="url"
            name="Resume"
            placeholder="Resume Url"
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control mt-6">
          <button className="btn btn-primary">Apply</button>
        </div>
      </form>
    </div>
  );
};

export default JobApply;
