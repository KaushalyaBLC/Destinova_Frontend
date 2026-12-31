import { useState, useEffect } from "react";
import styles from "./ClusterPage.module.css";
import { useNavigate, useParams } from "react-router-dom";
import api, { getErrorMessage, segment } from "../services/api";
import NavigationBar from "../components/NavigationBar";
import Footer from "../components/Footer";
import CareerBot from "../components/CareerBot";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

const ClusterPage = () => {
  const { cluster } = useParams();
  const [clusterData, setClusterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .get(`/crystal/cluster/${segment(cluster)}`)
      .then((response) => !cancelled && setClusterData(response.data))
      .catch((err) => !cancelled && setError(getErrorMessage(err)))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [cluster, attempt]);

  if (loading || error) {
    return (
      <>
        <NavigationBar />
        <div className={`${styles.content} container`}>
          {error ? (
            <ErrorMessage message={error} onRetry={() => setAttempt((n) => n + 1)} />
          ) : (
            <Loading />
          )}
        </div>
        <Footer />
      </>
    );
  }

  return (
    <div className={`${styles[clusterData?.industry]}`}>
      <NavigationBar />
      <div className={styles.content}>
        <div className="container">
          <div className="d-lg-flex ">
            {/* Left Section */}
            <div className="col-lg-5">
              <h2>{clusterData?.name}</h2>
              <p>{clusterData?.definition}</p>

              {/* Key Areas Section */}
              <div>
                <h4 className="border border-light p-2 border-2 rounded">
                  Key Areas
                </h4>
                {clusterData?.key_areas?.map((area) => (
                  <div key={area._id}>
                    <h5>{area.title}</h5>
                    <p>{area.description}</p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="border border-light p-2 border-2 rounded">
                  Education & Training
                </h4>
                {clusterData?.education_training?.map((education) => (
                  <div key={education._id} className="mt-4">
                    <h5>{education.title}</h5>
                    <ul>
                      {education.description?.map((desc, index) => (
                        <li key={index}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="border border-light p-2 border-2 rounded">
                  Employment Sectors
                </h4>
                {clusterData?.employment_sectors?.map((employment) => (
                  <div key={employment._id} className="mt-4">
                    <h5>{employment.title}</h5>
                    <p>{employment.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Spacer Column */}
            <div className="col-lg-1"></div>

            {/* Right Section */}
            <div className="col-lg-6">
              <div>
                <h4 className="border border-light p-2 border-2 rounded">
                  Popular Careers
                </h4>
                {clusterData?.career_paths?.map((career) => (
                  <div
                    key={career._id ?? career.title}
                    className={styles.career}
                    onClick={() => {
                      navigate(`/career-vision/career/${segment(career.title)}`);
                    }}
                  >
                    <h5>{career.title}</h5>
                    <p>{career.description}</p>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="border border-light p-2 border-2 rounded">
                  Skills Required
                </h4>
                {clusterData?.skills_required?.map((skill) => (
                  <div key={skill._id} className="mt-3">
                    <p>
                      <b>{skill.title}: </b>
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="border border-light p-2 border-2 rounded">
                  Future Trends
                </h4>
                {clusterData?.future_trends?.map((trend) => (
                  <div key={trend._id} className="mt-3">
                    <p>
                      <b>{trend.title}: </b>
                      {trend.description}
                    </p>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="border border-light p-2 border-2 rounded">
                  Opportunities
                </h4>
                {clusterData?.opportunities?.map((opportunity) => (
                  <div key={opportunity._id} className="mt-3">
                    <p>
                      <b>{opportunity.title}: </b>
                      {opportunity.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <CareerBot />
      <Footer />
    </div>
  );
};

export default ClusterPage;
