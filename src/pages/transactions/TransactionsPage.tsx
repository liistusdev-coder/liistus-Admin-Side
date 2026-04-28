import { useState } from "react";
import { TransactionsHeader } from "./components/TransactionsHeader";
import { TransactionsSummaryCard } from "./components/TransactionsSummaryCard";
import { TransactionsHistoryCard, type TransactionRow } from "./components/TransactionsHistoryCard";
import { TransactionDetailsPanel } from "./components/TransactionsDetailsPanel";
import { TransactionsEmptyState } from "./components/TransactionsEmptyState";
import { useDemoUiStore } from "../../stores/demo-ui-store";

export const TransactionsPage = () => {
  const [selectedTransaction, setSelectedTransaction] =
    useState<TransactionRow | null>(null);

  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);
  const showEmptyState = emptyStateMode === true;

  return (
    <div className="w-full">
      <div className="px-4 sm:px-8 lg:px-14">
        <TransactionsHeader
          onExport={() => {
            console.log("Export clicked");
          }}
        />

        <div className="py-6 space-y-6">
          <TransactionsSummaryCard
            onSelectDate={() => {
              console.log("Select date clicked");
            }}
          />

          {showEmptyState ? (
            <TransactionsEmptyState />
          ) : (
            <TransactionsHistoryCard
              onViewTransaction={(transaction) => {
                setSelectedTransaction(transaction);
              }}
            />
          )}
        </div>
      </div>

      <TransactionDetailsPanel
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />
    </div>
  );
};