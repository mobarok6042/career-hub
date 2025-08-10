import React from 'react';

const Job = ({ job }) => {
    const { logo, job_title, company_name, remote_or_onsite,location,job_type,salary } = job;
    return (
        <div className="card bg-base-100  shadow-2xl border border-[#7E90FE] rounded-2xl p-6">
            <figure>
                <img
                    src={logo}
                    alt="Shoes"
                    className="w-40 h-24" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{job_title}</h2>
                <h2 className="text-xl font-normal">{company_name}</h2>
                <div>
                    <button className="px-5 py-2 font-extrabold border rounded border-[#7E90FE] text-[#7E90FE] mr-5">{remote_or_onsite}</button>
                    <button className="px-5 py-2 font-extrabold border rounded border-[#7E90FE] text-[#7E90FE] mr-5">{job_type}</button>
                </div>
                <div className="card-actions">
                    <button className="btn btn-primary">View Details</button>
                </div>
            </div>
        </div>
    );
};

export default Job;