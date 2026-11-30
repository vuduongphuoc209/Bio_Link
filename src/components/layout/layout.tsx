import { ReactNode } from "react";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import styles from "@/components/layout/layout.module.scss";

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <div className={styles.siteLayout}>
      <Header />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}