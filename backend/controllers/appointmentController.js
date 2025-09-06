import { Appointment } from "../model/appointmentModel.js";
import { User } from "../model/userModel.js";

export const bookAppointmentController = async (req, res) => {
  try {
    const { patient, doctor, date, time, status } = req.body;

    if (!patient || !doctor || !date || !time || !status) {
      return res.status(400).send({
        success: false,
        message: "All fields (patient, doctor, date, time) are required",
      });
    }

    // ✅ check doctor exists & role is doctor
    const doctorUser = await User.findById(doctor);
    if (!doctorUser || doctorUser.role !== "doctor") {
      return res.status(400).send({
        success: false,
        message: "Invalid doctor",
      });
    }

    // ✅ check patient exists & role is patient
    const patientUser = await User.findById(patient);
    if (!patientUser || patientUser.role !== "patient") {
      return res.status(400).send({
        success: false,
        message: "Invalid patient",
      });
    }

    // ✅ create new appointment
    const appointment = new Appointment({
      patient,
      doctor,
      date,
      time,
      status,
    });

    await appointment.save();

    return res.status(201).send({
      success: true,
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Internal server error",
    });
  }
};

export const CancelAppointmentController = async (req, res) => {
  try {
    const { appointmentId } = req.params;

    if (!appointmentId) {
      return res.status(400).send({
        success: false,
        message: "Appointment ID is required",
      });
    }

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).send({
        success: false,
        message: "Appointment not found",
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    return res.status(200).send({
      success: true,
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Internal server error",
    });
  }
};

export const FetchBookedAppointmentController = async (req, res) => {
  try {
    const bookedAppointments = await Appointment.find({ status: "booked" })
      .populate("patient", "userName email")
      .populate("doctor", "userName email");

    if (bookedAppointments.length === 0) {
      return res.status(404).send({
        success: false,
        message: "No booked appointments found",
      });
    }

    return res.status(200).send({
      success: true,
      message: "Booked appointments fetched successfully",
      appointments: bookedAppointments,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Internal server error",
    });
  }
};
