"use client";

import Image from "next/image";
import Link from "next/link";

import styled from "@emotion/styled";

import { maxMedia } from "@/libs/media";

import { H2 } from "../common/heading";

export default function FormairaBoard() {
  return (
    <section aria-labelledby="formaira-heading">
      <H2 id="formaira-heading">Featured App</H2>
      <Card>
        <AppRow>
          <IconWrap>
            <Image
              src="/img/formaira-icon.png"
              alt="Formaira app icon"
              width={72}
              height={72}
              style={{ borderRadius: "1rem", display: "block" }}
            />
          </IconWrap>
          <AppInfo>
            <TitleRow>
              <AppTitle>Formaira</AppTitle>
              <Badge>Android &amp; iOS</Badge>
            </TitleRow>
            <AppDesc>
              An educational reference and study application for Mathematics, Physics, and Chemistry formulas,
              curriculum-organized chapters, interactive practice quizzes, daily streaks, and personal study notes.
            </AppDesc>
            <LinkRow>
              <PrimaryLink href="/formaira">Explore Formaira</PrimaryLink>
              <SecondaryLink href="/privacy">Privacy Policy</SecondaryLink>
              <SecondaryLink href="/delete-account">Delete Account</SecondaryLink>
            </LinkRow>
          </AppInfo>
        </AppRow>
      </Card>
    </section>
  );
}

const Card = styled.div`
  margin-top: 1rem;
  border: 1px solid var(--hr);
  border-radius: 1rem;
  padding: 1.75rem;
  background-color: var(--activeBG);
  ${maxMedia.mobile} {
    padding: 1.25rem;
  }
`;

const AppRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  ${maxMedia.mobile} {
    flex-direction: column;
    gap: 1rem;
  }
`;

const IconWrap = styled.div`
  flex-shrink: 0;
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid var(--hr);
  background-color: var(--white);
`;

const AppInfo = styled.div`
  flex: 1;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const AppTitle = styled.h3`
  margin: 0;
  font-size: 1.5rem;
  color: var(--header);
`;

const Badge = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--hr);
  background-color: var(--white);
  color: var(--secondary);
`;

const AppDesc = styled.p`
  margin: 0.65rem 0 1.25rem;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--black);
  opacity: 0.9;
`;

const LinkRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
`;

const PrimaryLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  background-color: var(--secondary);
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 600;
`;

const SecondaryLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid var(--hr);
  background-color: var(--white);
  color: var(--black);
  font-size: 0.9rem;
  font-weight: 500;
`;
