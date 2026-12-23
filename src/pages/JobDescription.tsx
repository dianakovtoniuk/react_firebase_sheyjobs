import { Col, message, Row } from "antd";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { applyJobPost, getApplicationsByJobId, getJobById } from "../apis/jobs";
import PageTitle from "../components/PageTitle";
import { HideLoading, ShowLoading } from "../redux/alertSlice";
import { useAppDispatch } from "../redux/hooks";
import { getErrorMessage } from "../utils/errors";
import { requireSessionUser } from "../utils/session";
import { Job } from "../types";

function JobDescription() {
  const params = useParams() as { id: string };
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [jobData, setJobData] = React.useState<Job | null>(null);
  const [showApplyButton, setShowApplyButton] = React.useState(true);
  const [alreadyApplied, setAlreadyApplied] = React.useState(false);
  const user = requireSessionUser();
  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const response = await getJobById(params.id);

      if (!response.success) {
        dispatch(HideLoading());
        message.error(response.message);
        return;
      }

      if (
        response.data.postedByUserId ===
        requireSessionUser().id
      ) {
        setShowApplyButton(false);
      }

      const applicationsResponse = await getApplicationsByJobId(params.id);

      if (
        (applicationsResponse.data ?? []).filter((item) => item.userId === user.id)
          .length > 0
      ) {
        setShowApplyButton(false);
        setAlreadyApplied(true);
      }

      dispatch(HideLoading());
      setJobData(response.data);
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  };

  const applyNow = async () => {
    try {
      dispatch(ShowLoading());
      if (!jobData) return;
      const response = await applyJobPost(jobData);
      dispatch(HideLoading());
      if (response.success) {
        message.success(response.message);
        navigate("/");
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(getErrorMessage(error));
      dispatch(HideLoading());
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    jobData && (
      <div>
        <PageTitle title={jobData.title} />

        <Row>
          <Col span={18}>
            <div className="d-flex flex-column gap-1">
              <div className="d-flex justify-content-between mt-1">
                <span>Company</span>
                <span>{jobData.company}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Location</span>
                <span>{jobData.location?.toUpperCase()}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Salary</span>
                <span>{jobData.salary}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Experience</span>
                <span>{jobData.experience} Years</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Notice Period</span>
                <span>{jobData.noticePeriod} Days</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Job Type</span>
                <span>{jobData.jobType}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Industry</span>
                <span>{jobData.industry?.toUpperCase()}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Posted On</span>
                <span>{jobData.postedOn}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Last Date To Apply</span>
                <span>{jobData.lastDateToApply}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Posted By</span>
                <span>{jobData.postedByUserName}</span>
              </div>
            </div>

            <h5 className="underline uppercase my-3">Job Description</h5>
            <span className="pt-2">{jobData.jobDescription}</span>

            {alreadyApplied && (
              <div className="already-applied">
                <span>
                  You have already applied for this job. You can view your
                  application status in the applied jobs section.
                </span>
              </div>
            )}

            <div className="d-flex gap-2 mt-3 justify-content-end">
              <button
                className="primary-outlined-btn"
                onClick={() => navigate("/")}
              >
                CANCEL
              </button>
              {showApplyButton && (
                <button className="primary-contained-btn" onClick={applyNow}>
                  APPLY NOW
                </button>
              )}
            </div>
          </Col>
        </Row>
      </div>
    )
  );
}

export default JobDescription;
