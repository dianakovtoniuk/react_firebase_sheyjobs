import React from "react";
import PageTitle from "../../../components/PageTitle";
import { Form, Tabs, message } from "antd";
import Experince from "./Experince";
import Education from "./Education";
import PersonalInfo from "./PersonalInfo";
import { ShowLoading, HideLoading } from "../../../redux/alertSlice";
import { getUserProfile, updateUserProfile } from "../../../apis/users";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch } from "../../../redux/hooks";
import { getErrorMessage } from "../../../utils/errors";
import { requireSessionUser } from "../../../utils/session";
import { User } from "../../../types";
const { TabPane } = Tabs;

function Profile() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate()
  const params = useParams() as { id: string };
  const loggedInUser = requireSessionUser();
  const [userData, setUserData] = React.useState<User | null>(null);
  const onFinish = async (values: Partial<User>) => {
    try {
      dispatch(ShowLoading());
      const response = await updateUserProfile(values);
      dispatch(HideLoading());
      if (response.success) {
        message.success(response.message);
      } else {
        message.error(response.message);
      }
    } catch (error) {
      dispatch(HideLoading());
      message.error(getErrorMessage(error));
    }
  };

  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const response = await getUserProfile(params.id);
      dispatch(HideLoading());
      if (response.success) {
        setUserData(response.data);
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <PageTitle title="Profile" />
      {userData && (
        <Form layout="vertical" onFinish={onFinish} initialValues={userData}>
          <Tabs defaultActiveKey="1">
            <TabPane tab="Personal Info" key="1">
              <PersonalInfo />
            </TabPane>
            <TabPane tab="Education" key="2">
              <Education />
            </TabPane>
            <TabPane tab="Experience" key="3">
              <Experince />
            </TabPane>
          </Tabs>
          <div className="d-flex justify-content-end gap-2">
            <button
              className="primary-outlined-btn"
              type="button"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
            {params.id === loggedInUser.id && (
              <button className="primary-contained-btn" type="submit">
                Save
              </button>
            )}
          </div>
        </Form>
      )}
    </div>
  );
}

export default Profile;
