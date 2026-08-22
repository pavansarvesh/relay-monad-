'use client'

import { useSendTransactionSync } from 'wagmi'
import { encodeFunctionData } from 'viem'
import { paymentRouterAbi, paymentRouterAddress } from '@/lib/contracts'
import type { Address } from 'viem'

const ROUTER_ADDRESS = paymentRouterAddress as Address

export function useSendGift() {
  const { sendTransactionSync, isPending, error } = useSendTransactionSync()

  const sendGift = async (to: Address, amount: bigint, note: string) => {
    const hash = await sendTransactionSync({
      to: ROUTER_ADDRESS,
      data: encodeFunctionData({
        abi: paymentRouterAbi,
        functionName: 'sendGift',
        args: [to, amount, note],
      }),
      gasLimit: 150000n,
      value: amount,
    })
    return hash
  }

  return { sendGift, isPending, error }
}

export function useTipCreator() {
  const { sendTransactionSync, isPending, error } = useSendTransactionSync()

  const tipCreator = async (to: Address, amount: bigint) => {
    const hash = await sendTransactionSync({
      to: ROUTER_ADDRESS,
      data: encodeFunctionData({
        abi: paymentRouterAbi,
        functionName: 'tipCreator',
        args: [to, amount],
      }),
      gasLimit: 120000n,
      value: amount,
    })
    return hash
  }

  return { tipCreator, isPending, error }
}

export function useSplitBill() {
  const { sendTransactionSync, isPending, error } = useSendTransactionSync()

  const splitBill = async (recipients: Address[], amounts: bigint[]) => {
    const total = amounts.reduce((a, b) => a + b, 0n)
    const hash = await sendTransactionSync({
      to: ROUTER_ADDRESS,
      data: encodeFunctionData({
        abi: paymentRouterAbi,
        functionName: 'splitBill',
        args: [recipients, amounts],
      }),
      gasLimit: 200000n,
      value: total,
    })
    return hash
  }

  return { splitBill, isPending, error }
}

export function useClaimPayment() {
  const { sendTransactionSync, isPending, error } = useSendTransactionSync()

  const claim = async (paymentId: bigint) => {
    const hash = await sendTransactionSync({
      to: ROUTER_ADDRESS,
      data: encodeFunctionData({
        abi: paymentRouterAbi,
        functionName: 'claim',
        args: [paymentId],
      }),
      gasLimit: 80000n,
    })
    return hash
  }

  return { claim, isPending, error }
}