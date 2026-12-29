"use client";

import { useState, type SyntheticEvent } from "react";
type View = "login" | "register" | "forgot";

export default function Home() {
  const [view, setView] = useState<View>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function switchView(v: View) {
    setView(v);
    setError("");
    setMessage("");
  }

  function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.includes("@")) {
      setError("Email không hợp lệ.");
      return;
    }
    if (view !== "forgot" && password.length < 6) {
      setError("Mật khẩu cần ít nhất 6 ký tự.");
      return;
    }
    if (view === "register" && password !== confirm) {
      setError("Mật khẩu nhập lại không khớp.");
      return;
    }

    if (view === "login") setMessage("Đăng nhập thành công (bản demo).");
    if (view === "register") setMessage("Tạo tài khoản thành công (bản demo).");
    if (view === "forgot")
      setMessage("Đã gửi link đặt lại mật khẩu (bản demo).");
  }

  const title =
    view === "login"
      ? "Đăng nhập"
      : view === "register"
        ? "Tạo tài khoản"
        : "Quên mật khẩu";
  const button =
    view === "login"
      ? "Đăng nhập"
      : view === "register"
        ? "Đăng ký"
        : "Gửi link đặt lại";

  const inputClass =
    "w-full rounded-lg border border-zinc-800 bg-black px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-white";

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4 font-sans">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
        <h1 className="mb-1 text-2xl font-semibold tracking-tight text-white">
          {title}
        </h1>
        <p className="mb-6 text-sm text-zinc-500">
          {view === "forgot"
            ? "Nhập email để nhận link đặt lại mật khẩu."
            : "Chào mừng bạn đến với ứng dụng của Minh."}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm text-zinc-400">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ban@example.com"
              className={inputClass}
            />
          </div>

          {view !== "forgot" && (
            <div>
              <label className="mb-1.5 block text-sm text-zinc-400">
                Mật khẩu
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ít nhất 6 ký tự"
                className={inputClass}
              />
            </div>
          )}

          {view === "register" && (
            <div>
              <label className="mb-1.5 block text-sm text-zinc-400">
                Nhập lại mật khẩu
              </label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Nhập lại mật khẩu"
                className={inputClass}
              />
            </div>
          )}

          {error && <p className="text-sm text-red-400">{error}</p>}
          {message && <p className="text-sm text-green-400">{message}</p>}

          <button
            type="submit"
            className="mt-1 rounded-full bg-white py-2.5 text-sm font-medium text-black transition hover:bg-zinc-300"
          >
            {button}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-zinc-500">
          {view === "login" ? (
            <>
              <button
                onClick={() => switchView("register")}
                className="hover:text-white"
              >
                Tạo tài khoản
              </button>
              <button
                onClick={() => switchView("forgot")}
                className="hover:text-white"
              >
                Quên mật khẩu?
              </button>
            </>
          ) : (
            <button
              onClick={() => switchView("login")}
              className="hover:text-white"
            >
              ← Quay lại đăng nhập
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
