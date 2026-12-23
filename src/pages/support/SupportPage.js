import React, { useState } from "react";
import styled from "styled-components";
import SubPageLayout from "../../components/SubPageLayout";
import { COMPANY_INFO } from "../../constants/siteData";

const INITIAL_FORM = {
  category: "정밀공구 (Wheel) 문의",
  company: "",
  name: "",
  phone: "",
  email: "",
  message: "",
  agree: false,
};

const SupportPage = () => {
  const [form, setForm] = useState(INITIAL_FORM);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.agree) {
      alert("개인정보 수집 및 이용에 동의해 주세요.");
      return;
    }
    // 추후 백엔드 메일 발송 API 연동
    alert(
      "문의가 정상적으로 접수되었습니다. 담당자 확인 후 빠르게 연락드리겠습니다.",
    );
    setForm(INITIAL_FORM);
  };

  return (
    <SubPageLayout
      category="SUPPORT"
      title="고객지원"
      subtitle="제품 견적, 기술 상담 및 기타 문의사항을 남겨주시면 신속히 답변해 드립니다."
    >
      <PageHeader>
        <Label>ONLINE INQUIRY</Label>
        <Heading>온라인 문의</Heading>
      </PageHeader>

      <ContentGrid>
        {/* 좌측 연락처 및 안내 */}
        <InfoPanel>
          <AccentLine />
          <InfoTitle>
            정밀한 기술 상담부터 납기 문의까지
            <br />
            담당 엔지니어가 직접 안내합니다.
          </InfoTitle>

          <ContactList>
            <ContactItem>
              <ContactLabel>대표전화</ContactLabel>
              <ContactValue>{COMPANY_INFO.tel}</ContactValue>
            </ContactItem>
            <ContactItem>
              <ContactLabel>FAX</ContactLabel>
              <ContactValue>{COMPANY_INFO.fax}</ContactValue>
            </ContactItem>
            <ContactItem>
              <ContactLabel>운영시간</ContactLabel>
              <ContactValue>평일 08:30 ~ 17:30 (주말·공휴일 휴무)</ContactValue>
            </ContactItem>
            <ContactItem>
              <ContactLabel>본사 위치</ContactLabel>
              <ContactValue>{COMPANY_INFO.address}</ContactValue>
            </ContactItem>
          </ContactList>
        </InfoPanel>

        {/* 우측 문의 폼 */}
        <FormBox onSubmit={handleSubmit}>
          <FieldRow>
            <Field>
              <FieldLabel>문의 분야 *</FieldLabel>
              <Select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="정밀공구 (Wheel) 문의">
                  정밀공구 (Wheel) 문의
                </option>
                <option value="기계가공 및 조립 견적">
                  기계가공 및 조립 견적
                </option>
                <option value="기술 지원 및 A/S">기술 지원 및 A/S</option>
                <option value="기타 일반 문의">기타 일반 문의</option>
              </Select>
            </Field>
            <Field>
              <FieldLabel>회사명 / 소속 *</FieldLabel>
              <Input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="회사명을 입력해 주세요"
                required
              />
            </Field>
          </FieldRow>

          <FieldRow>
            <Field>
              <FieldLabel>담당자명 *</FieldLabel>
              <Input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="성함을 입력해 주세요"
                required
              />
            </Field>
            <Field>
              <FieldLabel>연락처 *</FieldLabel>
              <Input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="010-0000-0000"
                required
              />
            </Field>
          </FieldRow>

          <Field>
            <FieldLabel>이메일 *</FieldLabel>
            <Input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@company.com"
              required
            />
          </Field>

          <Field>
            <FieldLabel>문의 내용 *</FieldLabel>
            <Textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="제품 사양, 가공 소재, 희망 납기 등 상세 내용을 남겨주시면 더욱 정확한 상담이 가능합니다."
              rows={6}
              required
            />
          </Field>

          <AgreeRow>
            <input
              type="checkbox"
              id="privacyAgree"
              name="agree"
              checked={form.agree}
              onChange={handleChange}
            />
            <label htmlFor="privacyAgree">
              문의 접수를 위한 개인정보 수집 및 이용에 동의합니다. (수집 항목:
              소속, 성명, 연락처, 이메일 / 목적 달성 후 파기)
            </label>
          </AgreeRow>

          <SubmitBtn type="submit">문의 접수하기</SubmitBtn>
        </FormBox>
      </ContentGrid>
    </SubPageLayout>
  );
};

export default SupportPage;

const PageHeader = styled.div`
  margin-bottom: 52px;
  padding-bottom: 24px;
  border-bottom: 1px solid #e2e6ea;
`;

const Label = styled.span`
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: 10px;
`;

const Heading = styled.h2`
  font-size: clamp(24px, 2.6vw, 34px);
  font-weight: 800;
  color: #111418;
  letter-spacing: -0.025em;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 60px;
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const InfoPanel = styled.div``;

const AccentLine = styled.div`
  width: 32px;
  height: 3px;
  background: ${({ theme }) => theme.colors.primary};
  margin-bottom: 20px;
`;

const InfoTitle = styled.h3`
  font-size: 22px;
  font-weight: 700;
  line-height: 1.45;
  color: #111418;
  letter-spacing: -0.02em;
  word-break: keep-all;
  margin-bottom: 36px;
`;

const ContactList = styled.div`
  border-top: 2px solid #14171a;
`;

const ContactItem = styled.div`
  padding: 18px 0;
  border-bottom: 1px solid #e2e6ea;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const ContactLabel = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
  letter-spacing: 0.5px;
`;

const ContactValue = styled.span`
  font-size: 15px;
  font-weight: 500;
  color: #111418;
  word-break: keep-all;
`;

const FormBox = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 36px;
  background: #f8fafc;
  border: 1px solid #e2e6ea;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 24px 18px;
  }
`;

const FieldRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FieldLabel = styled.label`
  font-size: 13px;
  font-weight: 700;
  color: #1e293b;
`;

const inputStyles = `
  width: 100%;
  padding: 12px 14px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  font-size: 14px;
  color: #111418;
  font-family: inherit;
  outline: none;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: #2AC2F2;
  }
`;

const Input = styled.input`
  ${inputStyles}
`;

const Select = styled.select`
  ${inputStyles}
  cursor: pointer;
`;

const Textarea = styled.textarea`
  ${inputStyles}
  resize: vertical;
  line-height: 1.6;
`;

const AgreeRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 4px;

  input {
    margin-top: 3px;
    accent-color: #14171a;
    cursor: pointer;
  }

  label {
    font-size: 13px;
    line-height: 1.5;
    color: #475569;
    cursor: pointer;
    word-break: keep-all;
  }
`;

const SubmitBtn = styled.button`
  margin-top: 8px;
  padding: 15px 0;
  background: #14171a;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.5px;
  transition: background 0.25s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
  }
`;
