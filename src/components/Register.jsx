const Register = ({ email, password, setEmail, setPassword }) => {
  return (
    <>
      <h1 className="text-white text-2xl font-bold text-center mb-6">
        Create Account
      </h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full mb-4 px-4 py-2 rounded-lg bg-white/20 text-white"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full mb-6 px-4 py-2 rounded-lg bg-white/20 text-white"
      />
    </>
  );
};

export default Register;
