import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 11, fontFamily: 'Helvetica' },
  header: { borderBottom: '2px solid #1e3a8a', paddingBottom: 15, marginBottom: 20, textAlign: 'center' },
  schoolName: { fontSize: 24, fontWeight: 'bold', color: '#1e3a8a', marginBottom: 5 },
  reportTitle: { fontSize: 14, color: '#333', textTransform: 'uppercase', tracking: 1 },
  
  studentInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, backgroundColor: '#f8fafc', padding: 15, borderRadius: 5 },
  infoCol: { flex: 1 },
  row: { flexDirection: 'row', marginBottom: 5 },
  label: { width: 80, color: '#64748b', fontWeight: 'bold' },
  value: { flex: 1, color: '#1e293b' },
  
  table: { width: '100%', border: '1px solid #e2e8f0', marginBottom: 20 },
  tableHeader: { flexDirection: 'row', backgroundColor: '#f1f5f9', borderBottom: '1px solid #e2e8f0', padding: 8, fontWeight: 'bold' },
  tableRow: { flexDirection: 'row', borderBottom: '1px solid #e2e8f0', padding: 8 },
  colSubject: { flex: 3 },
  colScore: { flex: 1, textAlign: 'center' },
  colGrade: { flex: 1, textAlign: 'center' },
  colRemarks: { flex: 3 },

  summary: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10, paddingRight: 10 },
  summaryText: { fontSize: 12, fontWeight: 'bold' },
  
  remarksSection: { marginTop: 30, border: '1px solid #e2e8f0', padding: 15 },
  remarkBox: { marginBottom: 15 },
  remarkTitle: { fontWeight: 'bold', color: '#1e3a8a', marginBottom: 5 },
  remarkText: { color: '#334155', fontStyle: 'italic' },
  
  footer: { position: 'absolute', bottom: 30, left: 40, right: 40, textAlign: 'center', color: '#94a3b8', fontSize: 9, borderTop: '1px solid #e2e8f0', paddingTop: 10 },
});

interface Grade {
  subject: string;
  score: number;
  grade: string;
  remarks: string;
}

interface ReportCardProps {
  studentName: string;
  admissionNumber: string;
  className: string;
  academicYear: string;
  term: string;
  grades: Grade[];
  overallAverage: number;
  teacherRemarks: string;
  principalRemarks: string;
  attendanceDays: number;
  totalDays: number;
}

const ReportCardPDF: React.FC<ReportCardProps> = ({
  studentName, admissionNumber, className, academicYear, term,
  grades, overallAverage, teacherRemarks, principalRemarks, attendanceDays, totalDays
}) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.schoolName}>EduManager Academy</Text>
        <Text style={styles.reportTitle}>Termly Academic Report</Text>
      </View>

      <View style={styles.studentInfo}>
        <View style={styles.infoCol}>
          <View style={styles.row}>
            <Text style={styles.label}>Name:</Text>
            <Text style={styles.value}>{studentName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>ID No:</Text>
            <Text style={styles.value}>{admissionNumber}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Class:</Text>
            <Text style={styles.value}>{className}</Text>
          </View>
        </View>
        <View style={styles.infoCol}>
          <View style={styles.row}>
            <Text style={styles.label}>Year:</Text>
            <Text style={styles.value}>{academicYear}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Term:</Text>
            <Text style={styles.value}>{term}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Attendance:</Text>
            <Text style={styles.value}>{attendanceDays} / {totalDays} days</Text>
          </View>
        </View>
      </View>

      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={styles.colSubject}>Subject</Text>
          <Text style={styles.colScore}>Score</Text>
          <Text style={styles.colGrade}>Grade</Text>
          <Text style={styles.colRemarks}>Remarks</Text>
        </View>
        
        {grades.map((g, i) => (
          <View key={i} style={styles.tableRow}>
            <Text style={styles.colSubject}>{g.subject}</Text>
            <Text style={styles.colScore}>{g.score}</Text>
            <Text style={styles.colGrade}>{g.grade}</Text>
            <Text style={styles.colRemarks}>{g.remarks}</Text>
          </View>
        ))}
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>Overall Average: {overallAverage.toFixed(2)}%</Text>
      </View>

      <View style={styles.remarksSection}>
        <View style={styles.remarkBox}>
          <Text style={styles.remarkTitle}>Class Teacher's Remarks:</Text>
          <Text style={styles.remarkText}>{teacherRemarks || 'No remarks provided.'}</Text>
        </View>
        <View style={styles.remarkBox}>
          <Text style={styles.remarkTitle}>Principal's Remarks:</Text>
          <Text style={styles.remarkText}>{principalRemarks || 'No remarks provided.'}</Text>
        </View>
      </View>

      <Text style={styles.footer}>
        This is a system-generated academic report. Any unauthorized alterations to this document will render it invalid.
      </Text>
    </Page>
  </Document>
);

export default ReportCardPDF;
