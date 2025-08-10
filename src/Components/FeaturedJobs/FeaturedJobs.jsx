import { useState, useEffect } from 'react';
import Job from '../Job/Job';

const FeaturedJobs = () => {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        fetch('jobs.json')
            .then(res => res.json())
            .then(data => setJobs(data))
    }, [])

    return (
        <div>
            <div className="text-center">
            <h1 className="text-5xl">Featured Jobs:{jobs.length}</h1>
            <p className="text-center">Explore thousand of job oppotunities with all the information you need.It's your future.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {
                jobs.map(job => <Job key={job.id} job={job}></Job> )
            }
        </div>
        </div>
    );
};

export default FeaturedJobs;