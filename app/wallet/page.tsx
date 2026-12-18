"use client";

import { useState } from "react";
import Link from "next/link";
import {
  useAccount,
  useConnect,
  useDisconnect,
  useSignMessage,
  useSwitchChain,
} from "wagmi";
import { bsc } from "wagmi/chains";
import {
  ArrowLeft,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  Copy,
  LogOut,
} from "lucide-react";

export default function WalletPage() {
  const { address, chain, isConnected } = useAccount();
  const { connectors, connect, isPending, error } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain, isPending: switching } = useSwitchChain();
  const [signature, setSignature] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    signMessage,
    isPending: signing,
    error: signError,
  } = useSignMessage({
    mutation: {
      onSuccess(data) {
        setSignature(data);
      },
    },
  });

  const wrongNetwork = isConnected && chain?.id !== bsc.id;

  const message = [
    "1000X Before Christmas ($1000XMAS)",
    "Player wallet ownership verification",
    `Wallet: ${address}`,
    "This is a message signature only.",
    "No token transfer or transaction is authorized.",
  ].join("\n");

  async function copyAddress() {
    if (!address) return;
    await navigator.clipboard.writeText(address);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <main className="min-h-screen bg-[#071426] px-5 py-10 text-white">
      <div className="mx-auto max-w-2xl">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#e9bd70]"
        >
          <ArrowLeft size={17} /> Back to 1000XMAS
        </Link>

        <header className="py-12 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#e9bd70]/50 bg-[#e9bd70]/10 text-[#e9bd70]">
            <Wallet size={30} />
          </div>

          <p className="text-xs font-bold tracking-[.3em] text-[#e9bd70]">
            1000X BEFORE CHRISTMAS
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            PLAYER <span className="text-[#e9bd70]">WALLET</span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400">
            Connect your wallet to prepare your $1000XMAS gaming profile
            and participate in future competitions.
          </p>
        </header>

        <section className="rounded-xl border border-[#e9bd70]/30 bg-white/[.04] p-6 sm:p-8">

          {!isConnected ? (
            <>
              <h2 className="text-xl font-bold">Connect your wallet</h2>

              <p className="mt-2 text-sm text-slate-400">
                Select MetaMask, Trust Wallet or another compatible wallet.
              </p>

              <div className="mt-6 space-y-3">
                {connectors.map((connector) => (
                  <button
                    key={connector.uid}
                    disabled={isPending}
                    onClick={() =>
                      connect({
                        connector,
                        chainId: bsc.id,
                      })
                    }
                    className="flex w-full items-center justify-between rounded-lg border border-white/15 bg-[#10243b] p-5 text-left transition hover:border-[#e9bd70] disabled:opacity-50"
                  >
                    <div>
                      <span className="block font-bold">
                        {connector.name}
                      </span>
                      <span className="mt-1 block text-xs text-slate-400">
                        Connect using your wallet
                      </span>
                    </div>

                    <Wallet className="text-[#e9bd70]" />
                  </button>
                ))}
              </div>

              {error && (
                <p className="mt-4 break-words text-sm text-red-400">
                  {error.message}
                </p>
              )}
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 size={20} />
                <span className="font-bold">Wallet connected</span>
              </div>

              <div className="mt-5 rounded-lg bg-[#071426] p-4">
                <p className="text-xs tracking-widest text-slate-500">
                  WALLET ADDRESS
                </p>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <code className="break-all text-sm">{address}</code>

                  <button onClick={copyAddress}>
                    {copied ? (
                      <CheckCircle2 size={18} className="text-green-400" />
                    ) : (
                      <Copy size={18} className="text-[#e9bd70]" />
                    )}
                  </button>
                </div>

                <p className="mt-4 text-xs text-slate-400">
                  Network: {chain?.name || "Unknown"}
                </p>
              </div>

              {wrongNetwork && (
                <button
                  disabled={switching}
                  onClick={() => switchChain({ chainId: bsc.id })}
                  className="mt-5 w-full rounded-lg bg-amber-400 px-5 py-3 font-bold text-black disabled:opacity-50"
                >
                  {switching
                    ? "Switching network..."
                    : "Switch to BNB Smart Chain"}
                </button>
              )}

              {!wrongNetwork && (
                <div className="mt-6 rounded-lg border border-white/10 p-5">
                  <div className="flex items-center gap-2 font-bold">
                    <ShieldCheck className="text-[#e9bd70]" size={20} />
                    Verify wallet ownership
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-400">
                    Sign a verification message to demonstrate ownership
                    of this wallet. This does not send BNB or authorize
                    token transfers.
                  </p>

                  <button
                    disabled={signing}
                    onClick={() => {
                      setSignature(null);
                      signMessage({ message });
                    }}
                    className="mt-5 w-full rounded-lg bg-gradient-to-r from-[#f3d18d] to-[#d8a64e] px-5 py-4 font-extrabold text-[#21180d] disabled:opacity-50"
                  >
                    {signing
                      ? "Waiting for signature..."
                      : "Verify My Wallet"}
                  </button>

                  {signError && (
                    <p className="mt-3 break-words text-xs text-red-400">
                      {signError.message}
                    </p>
                  )}

                  {signature && (
                    <div className="mt-4 rounded-lg border border-green-500/30 bg-green-500/10 p-4">
                      <p className="font-bold text-green-400">
                        Message signed successfully!
                      </p>
                      <code className="mt-3 block break-all text-xs text-slate-300">
                        {signature}
                      </code>
                      <p className="mt-3 text-xs text-slate-400">
                        Signature is currently held in this browser session.
                        Server verification and permanent player registration
                        are the next backend tasks.
                      </p>
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={() => {
                  disconnect();
                  setSignature(null);
                }}
                className="mt-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
              >
                <LogOut size={16} /> Disconnect wallet
              </button>
            </>
          )}
        </section>

        <div className="mt-6 rounded-lg border border-white/10 p-4 text-xs leading-6 text-slate-400">
          <b className="text-[#e9bd70]">Security:</b> Never enter your
          recovery phrase or private key. This page does not request
          token approvals or transactions.
        </div>

        <p className="mt-8 text-center text-xs tracking-widest text-slate-500">
          1000X BEFORE CHRISTMAS · $1000XMAS
        </p>
      </div>
    </main>
  );
}
