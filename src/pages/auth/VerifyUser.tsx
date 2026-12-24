import { useEffect, useRef, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { VerifyUserAction } from "../../features/auth/authAction";
import { ApiResult } from "../../HelperAxios/axiosConnected";
import AlertMessage from "../../components/alert/AlertMessage";

const VerifyUser = () => {
  const [isPending, setPending] = useState(true);
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("sessionId");
  const t = searchParams.get("t");
  const [response, setResponse] = useState<ApiResult>();
  const calledRef = useRef(false);

  useEffect(() => {
    if (!sessionId || !t) return;
    if (calledRef.current) return; // skip the 2nd run (StrictMode or re-render)
    calledRef.current = true;

    const activateUser = async () => {
      const result = await VerifyUserAction({ sessionId, t });
      setTimeout(() => {
        setResponse(result);
        setPending(false);
      }, 3000);
    };
    activateUser();
  }, [sessionId, t]);
  return (
    <>
      <div className="m-auto flex justify-center">
        {isPending && (
          <div className="m-auto flex justify-center items-center flex-col">
            <div>
              <span className="loading loading-bars loading-xl"></span>
            </div>
            <div className="text-danger">
              Please wait..... don't not close the browser!
            </div>
          </div>
        )}
        {response?.status && (
          <>
            {response.status === "success" ? (
              <>
                <div>
                  <AlertMessage clc="alert-success" mgs={response.message} />
                  <br />
                  <Link to="/login">
                    <AlertMessage clc="alert-info alert-dash" mgs="Login Now" />
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div>
                  <AlertMessage clc="alert-warning" mgs={response.message} />
                  <br />
                  <Link to="/re-active">
                    <AlertMessage
                      clc="alert-info alert-outline"
                      mgs="Please try again!"
                    />
                  </Link>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default VerifyUser;
