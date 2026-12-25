// 'use client' を付けていない
import styled from 'styled-components'

export const Button = styled.button<{ $primary?: boolean }>`
  padding: 8px 12px;
  font: inherit;
  color: ${({ $primary }) => ($primary ? '#ffffff' : '#1f2937')};
  background: ${({ $primary }) => ($primary ? '#2563eb' : '#ffffff')};
  border: 1px solid ${({ $primary }) => ($primary ? '#2563eb' : '#d1d5db')};
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    border-color: #2563eb;
  }

  &:disabled {
    color: #6b7280;
    background: #f3f4f6;
    border-color: #d1d5db;
    cursor: default;
  }
`
