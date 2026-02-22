// app/components/common/ButtonDemo.tsx

"use client"; // 

import { PrimaryButton, SuccessButton, DangerButton, WarningButton, DefaultButton } from "./Button";

export const ButtonDemo = () => {
    return (
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
            <PrimaryButton onClick={() => alert("Saved!")}>
                Save Changes
            </PrimaryButton>

            <SuccessButton isLoading={true}>
                Processing...
            </SuccessButton>

            <DangerButton>
                Delete
            </DangerButton>

            <WarningButton>
                Warn Me
            </WarningButton>
            <DefaultButton>
                Default
            </DefaultButton>
        </div>
    );
};