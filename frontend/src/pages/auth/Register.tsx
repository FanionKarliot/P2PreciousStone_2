import React, { useState } from "react";
import { FloatingInput } from "../../components/form/FloatingInput";
import AuthLayout from "../../components/layout/auth/AuthLayout";
import { HiClock, HiMail, HiUser, HiUserAdd } from "react-icons/hi";
import { useAuth } from "../../contexts/auth/AuthContext";
import Button from "../../components/form/Button";

function Register() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmed_password, setConfirmedPassword] = useState<string>("");
  const { registerUser, isSuccess, error_name, error_email, error_password, isLoading } =
    useAuth();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      name,
      email,
      password,
      confirmed_password,
    };

    const result = await registerUser(data);

    if (result?.success) {
      console.log("Inscription réussie !");
      // Ici tu peux rediriger l'utilisateur ou vider le formulaire
      setName("");
      setEmail("");
      setPassword("");
      setConfirmedPassword("");
    } else {
      console.log("Erreur lors de l'inscription :");
    }
  };

  return (
    <>
      <div className="">
        <AuthLayout title="Inscription" text="Venez vous inscrire">
          <form onSubmit={submit} className="space-y-5">
            <div>
              <FloatingInput
                id="name"
                label="Nom"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={error_name}
                required
                colorVariant="primary"
                icon={<HiUser className="w-5 h-5" />}
              />
            </div>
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
            <div>
              <FloatingInput
                id="confirmed_password"
                label="Confirmation"
                type="password"
                value={confirmed_password}
                onChange={(e) => setConfirmedPassword(e.target.value)}
                error={null}
                required
                colorVariant="primary"
                icon={<HiUser className="w-5 h-5" />}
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

export default Register;
