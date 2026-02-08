import { FCC } from "@/types/common";
import ReactQueryProvider from "./ReactQueryProvider";

export const BaseProvider: FCC = ({ children }) => {
    return <ReactQueryProvider>
        {children}
    </ReactQueryProvider>
}