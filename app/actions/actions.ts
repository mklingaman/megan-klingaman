'use server'
 
import { cookies } from 'next/headers'
 
export async function cookieAction(value: string) {
  const cookieStore = await cookies()
 
  // Get cookie
  cookieStore.get('color-theme')?.value
 
  // Set cookie
  cookieStore.set('color-theme', value)
 
  // Delete cookie
//   cookieStore.delete('color-theme')
}