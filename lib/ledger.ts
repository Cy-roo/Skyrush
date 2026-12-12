import { supabase } from './supabase';

export async function postLedger(userId: string, type: string, amount: number, idempotencyKey: string) {
  const { data: profile } = await supabase
    .from('profiles')
    .select('balance')
    .eq('id', userId)
    .single();

  const currentBalance = profile?.balance || 0;
  const newBalance = currentBalance + amount;

  await supabase.from('ledger_entries').insert({
    user_id: userId,
    type: type,
    amount: amount,
    balance_after: newBalance,
    idempotency_key: idempotencyKey
  });

  await supabase
    .from('profiles')
    .update({ balance: newBalance })
    .eq('id', userId);

  return newBalance;
      }
