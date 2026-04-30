import { useState } from "react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("🔥 FORM SUBMITTED");

    // ✅ validation
    if (!email || !password) {
      console.log("❌ Empty fields");
      return setMessage("All fields required");
    }

    if (password.length < 6) {
      console.log("❌ Password short");
      return setMessage("Password must be at least 6 characters");
    }

    const cleanEmail = email.trim().toLowerCase();

    const url = isLogin
      ? "http://localhost:5000/login"
      : "http://localhost:5000/register";

    try {
      setLoading(true);
      setMessage("");

      console.log("📤 Sending request to:", url);
      console.log("📦 Payload:", { email: cleanEmail, password });

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: cleanEmail, password }),
      });

      console.log("📥 Raw response:", res);

      // 🔥 पहले JSON parse करो
      const data = await res.json();

      // 🔥 response ok check (better message)
      if (!res.ok) {
        return setMessage(data.message || "Server error");
      }

      setMessage(data.message);

      if (data.success && isLogin) {
        localStorage.setItem("token", data.token);
        window.location.href = "/dashboard";
      }

      if (data.success && !isLogin) {
        setIsLogin(true);
      }

      setEmail("");
      setPassword("");

    } catch (err) {
      console.log("💥 ERROR:", err);
      setMessage("Server error / backend not running");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-[350px]"
      >
        <h1 className="text-white text-2xl font-bold text-center mb-4">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>

        {message && (
          <p className="text-center text-sm text-white mb-4">{message}</p>
        )}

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

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 text-white rounded-lg ${
            isLogin ? "bg-blue-600" : "bg-green-600"
          } ${loading ? "opacity-50" : ""}`}
        >
          {loading ? "Processing..." : isLogin ? "Login" : "Register"}
        </button>

        <p
          onClick={() => {
            setIsLogin(!isLogin);
            setMessage("");
          }}
          className="text-gray-300 text-sm mt-4 text-center cursor-pointer"
        >
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </p>
      </form>
    </div>
  );
};

export default Auth;