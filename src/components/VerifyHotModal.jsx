import { playClick } from '../utils/click.js';

export default function VerifyHotModal({ open, onConfirm, onUpgrade }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm overflow-hidden rounded-3xl bg-slate-900 ring-1 ring-white/10 shadow-2xl">
        <div className="bg-gradient-to-br from-rose-500/30 via-amber-500/20 to-emerald-500/10 px-6 py-6">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-300">
            Cooling Compliance Check
          </div>
          <h2 className="mt-1 text-2xl font-black text-white">
            Please verify that you are hot 🥵
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Để tiếp tục sử dụng dịch vụ làm mát, chúng tôi cần xác nhận bạn đang
            <i> thực sự nóng</i>. Đây là chính sách Cooling-as-a-Service Compliance.
          </p>
        </div>
        <div className="space-y-2 px-6 py-5">
          <button
            onClick={() => { playClick('beep'); onConfirm(); }}
            className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 py-3 text-sm font-bold text-white shadow-lg transition active:scale-95 hover:brightness-110"
          >
            Yes I'm hot ✅
          </button>
          <button
            onClick={() => { playClick('beep'); onConfirm(); }}
            className="w-full rounded-xl bg-white/5 py-3 text-sm font-bold text-slate-200 ring-1 ring-white/10 transition active:scale-95 hover:bg-white/10"
          >
            Still sweating 💦
          </button>
          <button
            onClick={() => { playClick('beep'); onUpgrade(); }}
            className="mt-2 w-full text-center text-[11px] text-amber-300 hover:underline"
          >
            Auto-verify with Premium → bỏ qua check này
          </button>
        </div>
      </div>
    </div>
  );
}
