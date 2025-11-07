import React, { useState } from "react";
import { FloatingInput } from "../../components/form/FloatingInput";
import AuthLayout from "../../components/layout/auth/AuthLayout";
import { HiClock, HiMail, HiUser, HiUserAdd } from "react-icons/hi";
import { useAuth } from "../../contexts/auth/AuthContext";
import Button from "../../components/form/Button";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigate = useNavigate();
  const { loginUser, isSuccess, error_email, error_password, isLoading } =
    useAuth();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      email,
      password,
    };

    const result = await loginUser(data);

    if (result?.success) {
      console.log("Connexion réussie !");
      setEmail("");
      setPassword("");
      navigate('/')
    } else {
      console.log("Erreur lors de l'inscription :");
    }
  };

  return (
    <>
      <div className="">
        <AuthLayout title="Connexion" text="Venez vous inscrire">
          <form onSubmit={submit} className="space-y-5">
            <div>
              <FloatingInput
                id="email"
                label="Email"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error_email}
                required
                colorVariant="primary"
                icon={<HiMail className="w-5 h-5" />}
              />
            </div>
            <div>
              <FloatingInput
                id="password"
                label="Mot de passe"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={error_password}
                required
                colorVariant="primary"
                icon={<HiClock className="w-5 h-5" />}
              />
            </div>
            <div className="">
              <Button label={'Inscrire'} isLoading={isLoading} />
            </div>
          </form>
        </AuthLayout>
      </div>
    </>
  );
}

export default Login;
