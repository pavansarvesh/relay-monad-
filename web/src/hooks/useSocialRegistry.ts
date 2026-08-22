'use client'

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { socialRegistryAbi, socialRegistryAddress } from '@/lib/contracts'
import { useAccount } from 'wagmi'
import type { Address } from 'viem'

const REGISTRY_ADDRESS = socialRegistryAddress as Address

export function useSocialRegistry() {
  const { address } = useAccount()
  const { writeContract, isPending: isWriting } = useWriteContract()

  const register = async (handle: string) => {
    writeContract({
      address: REGISTRY_ADDRESS,
      abi: socialRegistryAbi,
      functionName: 'register',
      args: [handle.toLowerCase()],
    })
  }

  const setHandle = async (handle: string) => {
    writeContract({
      address: REGISTRY_ADDRESS,
      abi: socialRegistryAbi,
      functionName: 'setHandle',
      args: [handle.toLowerCase()],
    })
  }

  return { register, setHandle, isWriting }
}

export function useResolveHandle(handle: string) {
  const { data, isLoading, error, refetch } = useReadContract({
    address: REGISTRY_ADDRESS,
    abi: socialRegistryAbi,
    functionName: 'resolve',
    args: [handle.toLowerCase()],
    query: {
      enabled: handle.length > 0,
    },
  })

  return { address: data as Address | undefined, isLoading, error, refetch }
}

export function useMyHandle() {
  const { address } = useAccount()
  const { data, isLoading, error, refetch } = useReadContract({
    address: REGISTRY_ADDRESS,
    abi: socialRegistryAbi,
    functionName: 'getHandle',
    args: [address as Address],
    query: {
      enabled: !!address,
    },
  })

  return { handle: data as string | undefined, isLoading, error, refetch }
}