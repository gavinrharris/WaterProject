import { useState, useEffect } from 'react';
import type { Project } from './types/project';

function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);
  const [pageNum, setPageNum] = useState<number>(1);

  useEffect(() => {
    const fetchProjects = async () => {
      const response = await fetch(
        `http://localhost:4000/api/water/allprojects?pageHowMany=${pageSize}&pageNum=${pageNum}`
      );
      const data = await response.json();
      setProjects(data.projects);
      setTotalItems(data.totalNumProjects);
      setTotalPages(Math.ceil(data.totalNumProjects / pageSize));
    };

    fetchProjects();
  }, [pageSize, pageNum]);

  return (
    <div className="container mt-4">
      <h1>The Water Project</h1>

      {projects.map((p) => (
        <div className="card" key={p.projectId}>
          <div className="card-body">
            <h5 className="card-title">{p.projectName}</h5>
            <ul className="list-unstyled">
              <li>
                <strong>Type:</strong> {p.projectType}
              </li>
              <li>
                <strong>Regional Program:</strong> {p.projectRegionalProgram}
              </li>
              <li>
                <strong>Impact:</strong> {p.projectImpact}
              </li>
              <li>
                <strong>Phase:</strong> {p.projectPhase}
              </li>
              <li>
                <strong>Functionality Status:</strong>{' '}
                {p.projectFunctionalityStatus}
              </li>
            </ul>
          </div>
        </div>
      ))}

      <div className="d-flex align-items-center gap-3 mt-3 mb-3">
        <label>
          Results per page:{' '}
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPageNum(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </label>

        <button
          className="btn btn-primary"
          disabled={pageNum === 1}
          onClick={() => setPageNum(pageNum - 1)}
        >
          Previous
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index + 1}
            className="btn btn-outline-primary"
            disabled={pageNum === index + 1}
            onClick={() => setPageNum(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button
          className="btn btn-primary"
          disabled={pageNum === totalPages}
          onClick={() => setPageNum(pageNum + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ProjectList;
